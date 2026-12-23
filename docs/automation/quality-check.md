# Independent quality check

**Status: scheduled daily since 2026-10-18 as part of the [daily batch](daily-batch.md); also run by hand.**

The checker is a separate session from the generator, with different
instructions and no access to the generator's reasoning. Preferably a different
agent (Claude checks Codex runs and vice versa).

Follow `docs/calibration/checker-brief.md`, which runs these steps in three
phases (options only, full questions blind, then compare) with
`pnpm calibration packets` and `pnpm calibration record`.

## Steps, per question

0. **Options-only test.** Before reading the stem, look at the four options alone
   and note which one you would pick. If that is the key and the choice is
   obvious (the others are straw men or carry giveaway wording), send the
   question back for rewrite under `docs/content-rules.md` §2 "Distractors".
   `pnpm calibration record` stores the result in `provenance.options_only`;
   CI fails a batch above the exam profile's `options_only_obvious_max`.
1. **Answer blind.** Read stem and options only; pick an answer and give a reason.
2. **Compare with the key.** If the blind answer differs, decide whether the key is
   wrong, the question is ambiguous, or the checker erred. Only "checker erred"
   with a clear reason passes.
3. **Ambiguity.** Could a well-prepared candidate defend a second option? Fail.
4. **Scope.** Is it inside the stated subdomain per the outline? Fail if not.
5. **Style.** Check against `docs/content-rules.md` §2 and the recipe's `style`.
6. **Explanations.** Accurate, specific for every option, and teaching.
7. **Originality.** Fail anything that reads like a known exam-prep question.
8. **Duplicates.** `pnpm validate` flags exact and near duplicates; also judge
   whether it tests the same idea as an existing question in the subdomain.

## Outcome

- **Pass:** set `status: published`, `provenance.checked_by: <run-id>-check`,
  `check_verdict: pass`. Small wording fixes are allowed; note them in the PR.
  A passing verdict grants no release authority. Follow [publishing](publishing.md).
- **Unsure:** set `status: in_review`, leave `check_verdict: pending`, and list it
  in the PR with the open question for the owner to decide.
- **Fail:** keep the file as a draft and record its ID, subdomain and reason
  in the PR's rejects table. Never reuse its ID or count it as a draft
  held back for difficulty balance.

Then run `pnpm check` and `pnpm validate --since origin/main`, and open the PR
as described in `publishing.md`. Daily batches stay in draft through the
[review exchange](daily-batch.md#review-exchange).
