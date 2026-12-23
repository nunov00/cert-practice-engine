# Publishing via pull request

**Status: scheduled daily since 2026-10-18 as part of the [daily batch](daily-batch.md); also run by hand.**

## The PR

- For a daily batch, use the [draft PR, title and review sequence](daily-batch.md#batch-run) instead of the manual title.
- Manual title: `Content: <exam> <domain> (<run-id>)`
- Uses `.github/pull_request_template.md`, filling the content section:
  - counts per subdomain and difficulty
  - checker rejects with reasons
  - **suggested spot-check sample**: 3 to 5 random questions, linked
  - **difficulty calibration**: the profile's `method` (or what changed in it),
    the options-only table from `pnpm calibration record`, the hard share from
    `pnpm calibration <exam>`, and the number of writer and checker rounds
- Questions in the PR are `published` with `check_verdict: pass` (they go live
  only when merged); any held for the owner's call are `in_review`.
- CI must be green.

## Owner spot-check

The owner may spot-check any sample and request fixes or exclusions.
Follow the [daily runbook](daily-batch.md) for batch reviews and the
[project delegations](../../PROJECT.md) for merge and release authority.
Publishing requires a separate deployment after merge.

## Fixes to published questions

Branch `fix/<question-id>`, change the file and describe the independently
verified defect and fix in the PR. Keep learner reports private under the
[feedback rules](../feedback.md). If the change alters
the tested concept, retire the old question and add a new ID instead.
