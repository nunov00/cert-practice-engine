"""Offline tests for the daily batch review deadline and receipt checks."""
from hashlib import sha256
import io
import os
import unittest
from unittest.mock import patch
from contextlib import redirect_stdout

if __package__:
    from .review_wait import wait
else:
    from review_wait import wait

SHA, BASE = "a" * 40, "b" * 40
OWNER = {"login": "nunov00"}
REPO = {"id": 1416101456, "full_name": "nunov00/cert-practice-engine"}
PR = dict(state="open", merged=False, draft=True, user=OWNER,
          title="Content: daily batch 2026-12-24", labels=[{"name": "daily-batch"}],
          base=dict(ref="main", repo=REPO, sha=BASE), head=dict(repo=REPO, sha=SHA))


def comment(number, app, body, timestamp):
    return dict(id=number, body=body, user=OWNER, performed_via_github_app={"slug": app},
                created_at=timestamp, updated_at=timestamp)


def history(rounds, *, justify_after=4):
    comments, reviews = [], []
    for n in range(1, rounds + 1):
        sha = "d" * 40 if n == 1 and rounds > 1 else SHA
        hour = f"2026-12-24T{n:02d}"
        rid = 76 + n
        request = f"Knowmark | Claude | R{n} | Review #42 | {sha} | {BASE}"
        if n > 1:
            request += "\nIssue: ambiguous wording\nVerify: one best answer"
        if n > justify_after:
            request += "\nAuthorised by initiating lead"
        text = f"Codex review: R{n} | #42 | {sha}\nno findings"
        receipt = f"Knowmark | Codex | R{n} | #42 | {sha} | {rid} | {sha256(text.encode()).hexdigest()}"
        comments.append(comment(2*n - 1, "claude", request, hour + ":01:00Z"))
        comments.append(comment(2*n, "chatgpt-codex-connector", receipt, hour + ":03:00Z"))
        reviews.append(dict(id=rid, user=OWNER, state="COMMENTED", commit_id=sha,
                            submitted_at=hour + ":02:00Z",
                            body=text))
    return comments, reviews


(REQUEST, RECEIPT), (REVIEW,) = history(1)


class ReviewWaitTest(unittest.TestCase):
    def setUp(self):
        # Synthetic thresholds, varied below to detect any fixed policy.
        env = patch.dict(os.environ, DISCUSSION_LIMITS="2 8 22")
        env.start()
        self.addCleanup(env.stop)

    def sleep(self, seconds):
        self.assertGreater(seconds, 0)
        self.elapsed += seconds
        self.assertLessEqual(self.elapsed, 720)

    def check(self, comments=(REQUEST, RECEIPT), reviews=(REVIEW,), *,
              round_no=1, delayed=False, change_head=False, latency=0, today="2026-12-24"):
        self.elapsed = 0

        def get(path):
            endpoint = path.partition("?")[0]
            if endpoint == "pulls/42":
                if change_head and self.elapsed:
                    return dict(PR, head=dict(repo=REPO, sha="c" * 40))
                return PR
            if endpoint == "issues/42/comments":
                self.elapsed = max(self.elapsed, latency)
                return list(comments[:-1] if delayed and not self.elapsed else comments)
            if endpoint == "pulls/42/reviews":
                return list(reviews)
            self.fail(f"Unexpected endpoint {path}")

        with redirect_stdout(io.StringIO()):
            return wait(42, SHA, BASE, get, lambda: self.elapsed, self.sleep, round_no=round_no, today=today)

    def test_delayed_receipt(self):
        self.assertEqual(self.check(delayed=True), 0)
        self.assertGreater(self.elapsed, 0)
        self.assertLess(self.elapsed, 720)

    def test_missing_receipt_times_out_even_with_review(self):
        for n in (1, 3):
            comments, reviews = history(n)
            self.assertEqual(self.check(comments[:-1], reviews, round_no=n), 124)
            self.assertEqual(self.elapsed, 720)

    def test_valid_receipt_returned_too_late(self):
        self.assertEqual(self.check(latency=720), 124)
        self.assertEqual(self.check(latency=721), 124)

    def test_followups_on_new_then_unchanged_head(self):
        for n in range(2, 12):
            with self.subTest(round_no=n):
                self.assertEqual(self.check(*history(n), round_no=n), 0)
        self.assertEqual(self.check(*history(12), round_no=12), 2)

    def test_limits_change_without_source_edits(self):
        os.environ["DISCUSSION_LIMITS"] = "2 4 8"
        self.assertEqual(self.check(*history(2), round_no=2), 0)
        self.assertEqual(self.check(*history(3), round_no=3), 2)
        self.assertEqual(self.check(*history(4, justify_after=2), round_no=4), 0)
        self.assertEqual(self.check(*history(5, justify_after=2), round_no=5), 2)

    def test_each_late_round_needs_its_own_authorisation(self):
        for n in (5, 6):
            comments, reviews = history(6)
            request = comments[2*n-2]
            request["body"] = request["body"].replace("Authorised by initiating lead", "Approved")
            self.assertEqual(self.check(comments, reviews, round_no=6), 2)

    def test_missing_or_invalid_limits_hold_before_waiting(self):
        del os.environ["DISCUSSION_LIMITS"]
        self.assertEqual(self.check(), 2)
        for raw in ("", "0 4 8", "2 4", "2 2 8", "6 4 8", "2 5 8", "2 4 9",
                    "2 4 8 10", "2 4 8\n", "2 4 +8", "2 4 08", "2 4 ８"):
            with self.subTest(raw=raw):
                os.environ["DISCUSSION_LIMITS"] = raw
                self.assertEqual(self.check(), 2)

    def test_followup_requires_issue_then_verification(self):
        comments, reviews = history(2)
        header = comments[2]["body"].splitlines()[0]
        for detail in ("", "\nIssue: text", "\nIssue:  \nVerify: text",
                       "\nIssue: text\nVerify:  ", "\nVerify: text\nIssue: text"):
            with self.subTest(detail=detail):
                comments[2]["body"] = header + detail
                self.assertEqual(self.check(comments, reviews, round_no=2), 2)

    def test_invalid_history(self):
        comments, reviews = history(3)
        self.assertEqual(self.check(comments[:2] + comments[4:], reviews[::2], round_no=3), 2)
        self.assertEqual(self.check(comments[:4] + comments[4:][::-1], reviews, round_no=3), 2)
        stale = dict(comments[-1], body=comments[3]["body"])
        self.assertEqual(self.check(comments[:-1] + [stale], reviews, round_no=3), 2)
        comments[0]["body"] = comments[0]["body"].replace(BASE, "e" * 40)
        self.assertEqual(self.check(comments, reviews, round_no=3), 2)

    def test_each_recorded_round_must_finish_before_deadline(self):
        for n in (1, 2):
            comments, reviews = history(2)
            timestamp = f"2026-12-24T0{n}:13:00Z"
            comments[2*n - 1].update(created_at=timestamp, updated_at=timestamp)
            self.assertEqual(self.check(comments, reviews, round_no=2), 2)

    def test_stale_batch_or_modified_review(self):
        self.assertEqual(self.check(today="2026-12-25"), 2)
        self.assertEqual(self.check(reviews=[dict(REVIEW, body=REVIEW["body"] + " altered")]), 2)
        self.assertEqual(self.check([REQUEST, dict(RECEIPT, body=RECEIPT["body"] + "\nextra")]), 2)

    def test_head_changes_while_waiting(self):
        self.assertEqual(self.check(delayed=True, change_head=True), 2)

    def test_requires_one_request_receipt_and_review(self):
        self.assertEqual(self.check([]), 2)
        self.assertEqual(self.check([RECEIPT]), 2)
        for duplicate in (REQUEST, RECEIPT):
            self.assertEqual(self.check([REQUEST, RECEIPT, dict(duplicate, id=4)]), 2)
        self.assertEqual(self.check(reviews=[]), 2)
        self.assertEqual(self.check(reviews=[REVIEW, dict(REVIEW, id=78)]), 2)

    def test_rejects_untrusted_comments(self):
        for i, original in enumerate((REQUEST, RECEIPT)):
            for change in (dict(performed_via_github_app={"slug": "other"}),
                           dict(user={"login": "other"}), dict(updated_at="2026-12-24T01:04:00Z"),
                           dict(body=original["body"].replace(SHA, BASE)),
                           dict(body="text\n" + original["body"])):
                with self.subTest(comment=original["id"], change=change):
                    comments = [REQUEST, RECEIPT]
                    comments[i] = dict(original, **change)
                    self.assertEqual(self.check(comments), 2)

    def test_rejects_mismatched_review(self):
        for change in (dict(id=78), dict(commit_id=BASE), dict(user={"login": "other"}),
                       dict(state="DISMISSED"), dict(body="no findings"),
                       dict(submitted_at="2026-12-24T01:00:00Z")):
            with self.subTest(change=change):
                self.assertEqual(self.check(reviews=[dict(REVIEW, **change)]), 2)


if __name__ == "__main__":
    unittest.main()
