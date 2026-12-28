"""Read-only delivery check for the scheduled Knowmark lead. Never authorises release."""
from datetime import datetime
from hashlib import sha256
from zoneinfo import ZoneInfo
import json
import os
import re
import subprocess
import sys
import time

REPO = "nunov00/cert-practice-engine"
OWNER = "nunov00"


def read(path):
    data = subprocess.check_output(
        ["gh", "api", "--method", "GET", f"repos/{REPO}/{path}"],
        env={k: v for k, v in os.environ.items() if k != "DISCUSSION_LIMITS"},
        timeout=15, stderr=subprocess.DEVNULL,
    )
    return json.loads(data)


def require(ok):
    if not ok:
        raise ValueError("unverified")


def limits():
    """Read the batch's verified thresholds from the trusted caller."""
    raw = os.environ["DISCUSSION_LIMITS"]
    require(re.fullmatch(r"[1-9][0-9]*(?: [1-9][0-9]*){2}", raw))
    normal, useful, maximum = map(int, raw.split())
    require(normal < useful < maximum and not (normal % 2 or useful % 2 or maximum % 2))
    return useful // 2, maximum // 2


def check_comment(c, app, first):
    require(c["user"]["login"] == OWNER and c["performed_via_github_app"]["slug"] == app)
    require(c["created_at"] == c["updated_at"] and c["body"].splitlines()[0] == first)
    if app != "claude":
        require(c["body"] == first)


def check_history(pr, sha, base, n, comments, reviews):
    """Match the entire sequence, including prior heads and the lead's follow-up scope."""
    useful, maximum = limits()
    require(0 < len(comments) <= 2 * maximum)
    require(len(reviews) == n and len(comments) in (2*n, 2*n+1))
    require(len({c["id"] for c in comments}) == len(comments))
    require(len({r["id"] for r in reviews}) == n)
    previous = ""
    for i, request in enumerate(comments[::2], 1):
        head = reviews[i-1]["commit_id"] if i <= n else sha
        require(re.fullmatch("[0-9a-f]{40}", head) and head != base)
        check_comment(request, "claude", f"Knowmark | Claude | R{i} | Review #{pr} | {head} | {base}")
        require(previous <= request["created_at"])
        if i > 1:
            lines = request["body"].splitlines()
            for line, prefix in ((lines[1], "Issue: "), (lines[2], "Verify: ")):
                require(line.startswith(prefix) and line[len(prefix):].strip())
            if i > useful:
                require(lines[3] == "Authorised by initiating lead")
        if i > n:
            break
        review, receipt = reviews[i-1], comments[2*i-1]
        rid = review["id"]
        require(type(rid) is int and rid > 0)
        digest = sha256(review["body"].encode("utf-8")).hexdigest()
        check_comment(receipt, "chatgpt-codex-connector",
                      f"Knowmark | Codex | R{i} | #{pr} | {head} | {rid} | {digest}")
        require(review["state"] == "COMMENTED" and review["user"]["login"] == OWNER)
        header, _, findings = review["body"].partition("\n")
        require(header == f"Codex review: R{i} | #{pr} | {head}" and findings.strip())
        require(request["created_at"] <= review["submitted_at"] <= receipt["created_at"])
        previous = receipt["created_at"]
        require((datetime.fromisoformat(previous.replace("Z", "+00:00")) -
                 datetime.fromisoformat(request["created_at"].replace("Z", "+00:00"))).total_seconds() < 720)


def wait(pr, sha, base, get=read, now=time.monotonic, sleep=time.sleep, seconds=720, round_no=1, today=None):
    def check_pr():
        p = get(f"pulls/{pr}")
        require(p["state"] == "open" and p["draft"] and not p["merged"])
        require(p["user"]["login"] == OWNER and any(x["name"] == "daily-batch" for x in p["labels"]))
        day = today or datetime.now(ZoneInfo("Europe/Zurich")).date().isoformat()
        require(p["title"] == f"Content: daily batch {day}")
        for side in ("base", "head"):
            repo = p[side]["repo"]
            require(repo["id"] == 1416101456 and repo["full_name"] == REPO)
        require(p["base"]["ref"] == "main" and p["base"]["sha"] == base and p["head"]["sha"] == sha)

    try:
        _, maximum = limits()
        require(type(round_no) is int and 1 <= round_no <= maximum)
        require(pr > 0 and 0 < seconds <= 720 and sha != base)
        require(all(re.fullmatch("[0-9a-f]{40}", x) for x in (sha, base)))
        deadline = now() + seconds
        check_pr()
        path = f"issues/{pr}/comments"
        pending = None
        while now() < deadline:
            comments = get(path)
            require(len(comments) in (2*round_no-1, 2*round_no))
            requests = comments[:2*round_no-1]
            if pending is None:
                pending = requests
            require(requests == pending)
            check_comment(pending[-1], "claude", f"Knowmark | Claude | R{round_no} | Review #{pr} | {sha} | {base}")
            if len(comments) == 2*round_no:
                reviews = get(f"pulls/{pr}/reviews")
                check_history(pr, sha, base, round_no, comments, reviews)
                require(reviews[-1]["commit_id"] == sha)
                check_pr()
                require(comments == get(path))
                check_history(pr, sha, base, round_no, comments, get(f"pulls/{pr}/reviews"))
                if now() < deadline:
                    print("VERIFIED", reviews[-1]["id"])
                    return 0
            remaining = deadline - now()
            if remaining > 0:
                sleep(min(30, remaining))
        print("HOLD timeout")
        return 124
    except (ValueError, KeyError, TypeError, IndexError, AttributeError, OSError, subprocess.SubprocessError):
        print("HOLD unverified state or read failure")
        return 2


if __name__ == "__main__":
    if len(sys.argv) != 5 or not all(re.fullmatch("[1-9][0-9]*", s) for s in (sys.argv[1], sys.argv[4])):
        sys.exit(2)
    try:
        sys.exit(wait(int(sys.argv[1]), sys.argv[2], sys.argv[3], round_no=int(sys.argv[4])))
    except ValueError:
        sys.exit(2)
