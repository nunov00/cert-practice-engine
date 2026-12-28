# Codex review of the daily batch

Review only on an authenticated [request from Claude](daily-batch.md#review-exchange).
Respect holds. Only the owner can authorise resumption. No access to
learner reports. Never start, schedule or run feedback processing here.

## What to review

The only eligible PR is the owner's open same-repository draft against
main, labelled `daily-batch`, titled `Content: daily batch <YYYY-MM-DD>`
for today's Swiss date. A GitHub event is only a wake-up. Verify the
complete conversation and all reviews against the runbook and
[delivery checks](../../tools/review_wait.py) on trusted main. Require
a single outstanding unedited Claude request, the next consecutive round
within the pinned limits, current head, original base and an intact history
of verified pairs. Check every follow-up's issue and test, including explicit
lead authorisation on each pair where required, before assigning a reviewer.
Require the owner account **and** native Claude app attribution on the
request. Validate each prior receipt using native Codex app attribution.
No action on stale, duplicate, cancelled, edited, late or uncertain work.

Have a fresh independent reviewer solve the first round in full. For
later rounds cover the specific issue and every change since the preceding
reviewed head, including affected related items. Verify ancestry. Carry
forward only unchanged coverage. On a clarification against the same
head recheck the named items. Give the worker public scope and revision
only, without previous answers, findings, PR description or private data.

Read `AGENTS.md`, `docs/content-rules.md`, `docs/calibration/checker-brief.md`
and, for each exam in the PR, `recipes/<exam>/recipe.yaml` and
`recipes/<exam>/calibration.yaml`. Then, for every in-scope added or changed question:

1. **Answer it blind first.** Read the entire stem and all option labels and text. Record a choice before seeing the key or explanations. If your
   answer differs from the key, say which is right and why.
2. **Ambiguity.** Could a well-prepared candidate defend a second option?
3. **Difficulty.** Is the key obvious from the options alone (straw-man
   distractors, giveaway wording, the key the only option of its kind, the key
   much longer)? The exam profile's targets apply; harder than the real exam is
   the goal when unsure.
4. **Accuracy and scope.** Facts, standards and terms are correct and current;
   the question sits inside its tagged subdomain.
5. **Explanations.** `why_correct` and every `why_not` are accurate and teach.
6. **Originality.** Anything that reads like a known exam-prep or official item.
7. **Duplicates** with existing questions of the same exam (overlap with other
   exams is fine).

If the PR changes `docs/exam-candidates.md`, also check the changed rows: the
exam facts match the issuer's official page, the demand evidence comes from
public, non-braindump sources and supports the score, and the ranking follows
the rules at the top of that file.

## How to report

Check the request, holds, exact base and head and absence of a reply
again before posting. Within 12 minutes of the request, post exactly
one COMMENT review for this round, pinned to the reviewed head, starting
with this exact first line after substitution.

```
Codex review: R<n> | #<PR> | <HEAD>
```

Name the scope reviewed. List findings per question ID, each with a
severity (`blocker` for a wrong key, ambiguity, factual error or copied
content; `minor` for wording and explanations) and the fix you suggest. Say
"no findings" if there are none.

Read back the sole matching review, its body, commit, numeric ID and
COMMENTED state. With the same valid request and unchanged draft, post one
top-level receipt on that PR and verify it. Use this single line. Compute the lowercase SHA-256 digest of the exact
UTF-8 review body returned by GitHub, without adding a newline.

```
Knowmark | Codex | R<n> | #<PR> | <HEAD> | <review ID> | <digest>
```

Never send a second review or receipt for the round. Do not approve,
request changes, push commits, merge, close, edit labels or release.
Never copy learner feedback or official exam material into the review.
Claude owns the final checks and release.
