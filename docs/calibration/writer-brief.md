# Writer brief

You write original multiple-choice questions for one exam. Read these first:

1. `recipes/<exam>/recipe.yaml`: scope, subdomains, `style`, `difficulty_mix`.
2. `recipes/<exam>/calibration.yaml`: the exam's profile, targets and `writer_notes`.
3. `docs/content-rules.md`, especially §2 "Distractors".
4. [`standard.md`](standard.md), "What makes a question too easy".
5. Every existing question in the target subdomain in full (stem, options,
   key and explanations, drafts included), to avoid testing the same decision
   again in new words.

## Rules

- **Original only.** Write from subject knowledge. Never use, adapt or
  reconstruct official, leaked, brain-dump or vendor questions.
- **Pitch above the official level.** When unsure whether a question is hard
  enough, make it harder.
- **Every distractor is a defensible practice** a competent professional would
  choose in some situation, at the same level of abstraction and in the same
  form as the key. It is wrong here only because of a specific stem detail.
- **Let the stem decide, without pointing at the key.** It must not paraphrase
  the key or rule out the other options one by one. A hard question needs two
  facts together (see below); one deciding fact makes it `medium` at most.
- **Include the reflex answer as a distractor** where one exists, ruled out by
  the stem.
- **No one-sided wording.** No absolute words (all, every, never, immediately,
  ban…) or "since/because" clauses that appear only in distractors. Keep option
  lengths close; the key is not the only longest option by habit.
- **Vary the form.** Mix short direct items and short scenarios as the profile
  says, and include FIRST/NEXT sequencing items where all four options are
  valid steps.
- **Label honestly.** `hard` means two or more distractors that stay
  plausible after reading the whole stem, separated from the key only by a stem
  detail. Stem length is not difficulty, and a question answered by computing a
  figure (a formula, plain arithmetic, a ratio) is `medium` at most.
- **Explain every option.** `why_correct` says why it is best; each `why_not`
  says why that option loses here.

## Writing hard questions that stay hard

Rewritten 2027-01-01 (owner-approved) after most `hard` labels were lowered
night after night. A stem with one fact that settles the answer makes a medium
question at most, however long it is. Build a hard one in this order:

1. **Start from the decision, not the control.** Pick a decision on which two
   competent professionals would really disagree. If one textbook sentence
   settles it ("phishing-resistant MFA beats push"), choose another.
2. **Write the three rivals before the stem.** Each is what a good professional
   would do if one circumstance were different. Note that circumstance. An
   option that is wrong in most circumstances is not a rival.
3. **Need two facts together.** The key wins only when the reader combines two
   stem facts, or works out a consequence the stem does not state (the date the
   attackers entered makes a "clean" backup useless). No single sentence
   decides it.
4. **Beat the rivals for different reasons.** Each fails on a different fact or
   combination. If one fact removes two rivals, change one of them.
5. **Every rival partly works.** It meets at least one of the stem's needs and
   costs something on another. The key has a visible cost too.
6. **Do not name the gap.** Give symptoms, figures and constraints, not the
   diagnosis. Delete any sentence whose only job is to rule out an option, and
   any that the key simply mirrors.
7. **The key still wins clearly for an expert** on what the stem says. Never
   rest it on an unstated fact. Difficulty comes from the weighing, not from
   missing information or trivia.
8. **Keep it short.** Aim for 40 to 55 words, never over 60, with at most two
   figures. If it needs more, choose a simpler decision.
9. **Vary it.** Do not let each question turn on durations, volumes or staff
   numbers. Use authority, incentives, ownership, obligations and trust too.

Keep all four options in the same form (actions, controls, roles or
documents), with similar length and specificity.

What gets a `hard` label lowered:

- Only one distractor is plausible after the stem (the others are straw men,
  "review later", "accept the risk" or an irrelevant role).
- The stem states the gap or the missing control, or lists "X is already in
  place" facts that cross options off one by one.
- The key is the lone umbrella or principle option among concrete steps, or the
  only "before approval" option, or wins by majority vote across "part 1;
  part 2" options.
- The answer is a computed figure, a definition or a recall fact (`medium` at
  most).
- It tests a decision already tested in the subdomain, drafts included.

Self-test before handing over a hard question: for each rival, name the
circumstance in which it would be right and the fact or pair of facts that
beats it here. Then delete each deciding fact in turn: if the answer is still
clear, that fact is not doing its work. If fewer than two rivals survive the
whole stem, it is `medium`; label it so, and write another hard question
instead.

## Before you hand over

1. Cover each stem and read only the options. If you can pick the key, rewrite
   the distractors.
2. Run `pnpm validate --since origin/main` and fix every error. Calibration
   cues on your questions are errors, not warnings.
3. Run `pnpm calibration <exam>` and check the hard share against the target.
4. Commit and hand over to a separate checker session. Do not check your own work.

In a rewrite round, the checker's notes say which questions were obvious and
why. Fix the cause (usually a lone umbrella key or a straw man), not just the
wording, and keep the key letter unless the checker found a wrong key.
