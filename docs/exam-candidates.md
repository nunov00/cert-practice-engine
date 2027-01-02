# Exam candidates

A ranked queue of the next 10 exams the platform could add, security-related
only for now (owner, 2026-10-18). The daily batch keeps it current
([`automation/daily-batch.md`](automation/daily-batch.md)) and Codex reviews the
changes with each daily PR. When every live exam reaches its pool target, the
top candidate is the one proposed to the owner. Adding an exam always waits for
the owner's decision.

Only exams not yet live on the platform are candidates (owner, 2026-12-28). An
exam leaves the queue in the PR that adds its recipe, and the next candidate
takes its place as a *to verify* row.

## How candidates are ranked

Score 1 to 5 on each, then rank by the total (demand counts double):

- **Demand (x2):** how many people sit the exam and how often employers ask for
  it. Evidence: issuer-published holder or candidate counts, public job-posting
  data (CyberSeek, large job boards), government role requirements.
- **Fit:** multiple choice and domain-based with published weights, as the
  engine expects. Exams with performance-based or lab tasks score lower: the
  site can only practise their multiple-choice part.
- **Calibration:** official outline and public sample questions to calibrate on
  (`docs/calibration/standard.md`).
- **Willingness to pay:** paid exam, professional audience, few free official
  practice options.
- **Synergy:** shares ground with exams already live, so writers and checkers
  start from known material.

Only public sources count as evidence: issuer pages, official reports, public
job-posting statistics. Never braindump or exam-dump sites. Each row says when
it was last checked; facts marked *to verify* have not been checked against the
issuer yet.

## Queue

Last full review: 2026-10-18 (initial ranking, from general knowledge of the
market; every row is *to verify* until a daily run checks it).

| Rank | Exam (issuer) | Format | Demand | Fit | Calib. | Pay | Synergy | Total | Checked |
|---:|---|---|---:|---:|---:|---:|---:|---:|---|
| 1 | CISA (ISACA) | 150 MCQ, 5 domains (18/18/12/26/26%) | 5 | 5 | 5 | 5 | 4 | 29 | 2026-12-30 |
| 2 | CRISC (ISACA) | 150 MCQ, 4 domains (26/22/32/20%) | 3 | 5 | 5 | 5 | 5 | 26 | 2026-12-31 |
| 3 | CCSP (ISC2) | 100-150 CAT items (MCQ and advanced types), 6 domains (17/20/17/16/17/13%) | 4 | 5 | 3 | 5 | 4 | 25 | 2027-01-01 |
| 4 | Security+ (CompTIA) | up to 90 in 90 min, MCQ and performance-based, 5 domains (16/24/19/27/14% in outline order on V8, SY0-801, launched 2026-11-17) | 5 | 3 | 4 | 4 | 3 | 24 | 2027-01-02 |
| 5 | CC (ISC2) | Adaptive (CAT), 100-125 items, 2 h, 5 domains (outline from 2026-09-01: 24/17.3/20/21.3/17.3) | 4 | 5 | 4 | 2 | 4 | 23 | 2026-12-19 |
| 6 | CEH (EC-Council) | 125 MCQ in 4 hours, v13; official blueprint v5 lists 9 domains (6/17/15/24/14/5/10/5/5%), applicability to v13 to confirm | 4 | 5 | 2 | 4 | 2 | 21 | 2026-12-24 |
| 7 | CySA+ (CompTIA) | up to 85 in 165 min, MCQ and performance-based, 4 domains (34/26/24/16% on V4 from 2026-06-23) | 3 | 3 | 4 | 4 | 3 | 20 | 2026-12-25 |
| 8 | SSCP (ISC2) | 100-125 CAT items (MCQ and advanced types) in 2 hours, 7 domains (16/15/15/14/9/16/15%) | 2 | 5 | 3 | 4 | 4 | 20 | 2026-12-26 |
| 9 | CGRC (ISC2) | 125 items (MCQ and advanced types) in 3 hours, 7 domains (16/10/14/17/16/14/13%) | 2 | 5 | 3 | 4 | 4 | 20 | 2026-12-27 |
| 10 | CSSLP (ISC2) | 125 items (MCQ and advanced types) in 3 hours, 8 domains (12/11/13/15/14/14/11/10%) | 2 | 5 | 3 | 4 | 4 | 20 | 2026-12-29 |

Rank follows the total; ties go to the higher demand score, then to the
older Checked date.

## Notes per candidate

- **CISA:** ISACA's audit exam; overlaps AAIR on risk and controls. Checked
  2026-10-19: 150 questions over five domains weighted 18/18/12/26/26%, on the
  outline in force since 2024-08-01; more than 207,000 holders since 1978, the
  largest ISACA audience, so demand moves from 4 to 5. ISACA publishes a free
  10-question practice quiz for calibration. Re-checked 2026-11-03: the outline
  page still lists 150 questions and the same five domains and weights, with no
  outline change announced; it now gives "more than 200,000" holders since
  1978. The free 10-question practice quiz is still listed, at exam difficulty
  per ISACA, with results shown after a form, so calibration stays at 5.
  Scores, total and rank unchanged.
  Re-checked 2026-11-27: the outline page still lists 150 questions over the
  same five domains and weights (18/18/12/26/26%), with no outline change
  announced; it gives no effective date or duration in its text, so those rest
  on earlier checks. It still says "more than 200,000" holders. The free
  10-question practice quiz is still live, at "the same level of difficulty"
  as the exam per ISACA, with results after a form, so calibration stays at 5.
  Scores, total and rank unchanged.
  Re-checked 2026-12-08: the outline page still lists 150 questions over the
  same five domains and weights (18/18/12/26/26%), with no outline change
  announced, and still says "more than 200,000" holders since 1978. The free
  practice quiz is still live, at "the same level of difficulty" as the exam
  per ISACA, so calibration stays at 5. Scores, total and rank unchanged.
  Re-checked 2026-12-30: the outline page still lists 150 questions over the
  same five domains and weights (18/18/12/26/26%), with no outline change
  announced, and still says "more than 200,000" people have obtained CISA
  since 1978. The free practice quiz is still live, at "the same level of
  difficulty" as the exam per ISACA, with results after a form, so calibration
  stays at 5. Scores, total and rank unchanged.
- **CRISC:** ISACA's IT risk exam; smaller audience but strong overlap with AAIR.
  Checked 2026-10-24: 150 questions over four domains (Governance 26%, Risk
  Assessment 22%, Risk Response and Reporting 32%, Technology and Security
  20%), on the outline in force since 2025-11-03, which reweighted two domains
  and kept the same four; more than 46,000 holders (ISACA's CRISC page, 2026-11-07), so demand
  stays at 3. ISACA publishes a free practice quiz for calibration.
  Re-checked 2026-11-07: the same 150 questions and four weights, the free
  10-question practice quiz, and no outline change announced.
  Re-checked 2026-11-17: unchanged (150 questions, 26/22/32/20%, no update
  notice on the outline page, free 10-question practice quiz still published).
  Re-checked 2026-12-31: the outline page still gives 150 questions and the same
  four weights, with no outline change announced. The free 10-question practice
  quiz is still live, at "the same level of difficulty" as the exam per ISACA,
  with results after a form, so calibration stays at 5. The CRISC page shows a
  "33K+" holders graphic, lower than the 46,000 recorded on 2026-11-07, which
  may count everyone certified since 2010; either figure fits a demand score of
  3. Scores, total and rank unchanged.
- **CCSP:** ISC2's cloud security exam, often taken after CISSP; shares
  CISSP's style. Checked 2026-10-24: adaptive (CAT) since 2025-10-01, 100 to
  150 items in 3 hours, pass mark 700/1000; outline in force since 2026-08-01
  keeps six domains weighted 17/20/17/16/17/13%. Like CISSP it mixes multiple
  choice with some advanced item types, so fit stays at 5. ISC2 offers an
  official [10-question CCSP quiz](https://cloud.connect.isc2.org/ccsp-quiz)
  in its [knowledge-check directory](https://www.isc2.org/certifications/quizzes),
  but its items could not be read through a page fetch, so calibration stays at
  3 provisionally until the quiz's structure is assessed. ISC2's
  [outline refresh notice](https://www.isc2.org/Insights/2026/06/isc2-ccsp-exam-outline-revised)
  also gives public evidence of demand for cloud security skills. Scores and
  rank unchanged. Re-checked 2026-11-08: the outline PDF still gives the
  2026-08-01 effective date, CAT delivery, 100 to 150 items in 3 hours, 700/1000,
  multiple choice and advanced item types, and the same six weights; no new
  outline is announced. The CCSP page and the quiz directory render their
  content client-side, so neither the quiz nor a holder count could be read
  through a page fetch; calibration stays at 3 and demand at 4. The CCSP page
  also lists U.S. DoDM 8140.03 approval. Scores, total and rank unchanged.
  Re-checked 2026-11-18: the outline page still carries the 2026-08-01 date
  and the same six domains, with no new outline announced; the exam page
  still lists 100 to 150 items in 3 hours. Weights, price and the quiz render
  client-side and could not be read through a page fetch, so the weights rest
  on the outline PDF checked on 2026-11-08; calibration stays at 3 and demand
  at 4. Scores, total and rank unchanged.
  Re-checked 2026-12-10: the outline page, dated 2026-08-01, now shows its
  examination information in the page text: CAT for all exams, 3 hours, 100 to
  150 items, multiple choice and advanced item types, 700/1000, and the same
  six weights (17/20/17/16/17/13%), with no new outline announced. No holder
  count or readable quiz items, so demand stays at 4 and calibration at 3.
  Scores, total and rank unchanged.
  Re-checked 2027-01-01: the outline page, still dated 2026-08-01, gives the
  same format (CAT, 3 hours, 100 to 150 items, multiple choice and advanced
  item types, 700/1000) and the same six weights (17/20/17/16/17/13%), with no
  outline change announced. The CCSP page still lists U.S. DoDM 8140.03
  approval, and shows no holder count or practice quiz in its page text, so
  demand stays at 4 and calibration at 3. Scores, total and rank unchanged.
- **Security+:** the most widely held entry security certification and a US
  DoD 8140 baseline, so its demand is the highest on the list. It ranks lower
  because its performance-based items cannot be practised here; a product note
  would have to say so. Checked 2026-10-26: up to 90 multiple-choice and
  performance-based items in 90 minutes, pass mark 750/900. V8 (SY0-801)
  launches around 2026-11-17 with five domains weighted 27/24/19/16/14%;
  V7 (SY0-701, 28/22/20/18/12%) retires in English on 2027-06-11. A recipe
  should be built on V8. CompTIA's exam pages list no free official sample
  questions, only paid practice products, so calibration moves from 4 to 3
  (total 24 to 23); rank unchanged.
  Re-checked 2026-11-09: the Security+ page still says V8 is expected to
  launch on or around 2026-11-17 and adds AI-related risks, security
  operations and modern environments; the V7 page confirms SY0-701 (up to 90
  multiple-choice and performance-based items, 90 minutes, 750/900, weights
  12/22/18/28/20% listed in outline order) and its English retirement on
  2027-06-11. The V8 page could not be fetched, so the V8 weights were not
  re-read and stay as recorded on 2026-10-26. Still no free official sample
  questions, only paid CertMaster products, so calibration stays at 3. Scores,
  total and rank unchanged (5th, above CC on the higher demand score).
  Re-checked 2026-11-19, two days after launch: the V8 page now loads and
  lists SY0-801 with a launch date of 2026-11-17, up to 90 multiple-choice and
  performance-based items in 90 minutes, pass mark 750/900, and five domains
  in outline order: General Security Concepts 16%, Threats, Vulnerabilities
  and Attacks 24%, Security Architecture 19%, Security Operations 27%,
  Security Program Management and Oversight 14%. The weights match the set
  recorded on 2026-10-26; the row now lists them in outline order. Practice
  resources are still paid CertMaster products only (the free item is the
  exam objectives), so calibration stays at 3. Scores, total and rank
  unchanged.
  Re-checked 2026-11-30: the V8 page still lists SY0-801, launched
  2026-11-17, a maximum of 90 multiple-choice and performance-based items in
  90 minutes, pass mark 750/900, and the same five domains and weights
  (16/24/19/27/14%); V7 retires in English on 2027-06-11 and in translated
  exams on 2027-08-13. Correction: CompTIA does publish a free page of 10
  practice questions with answers, but only for the retiring V7; no free V8
  set was found and the V8 page lists only paid CertMaster products, so
  calibration stays at 3 for a V8 recipe. CompTIA says Security+ was one of
  the first certifications approved under DoD 8140, a statement about V7; no
  V8 approval statement was found. Scores, total and rank unchanged.
  Re-checked 2026-12-11: the V8 page still lists SY0-801, launched
  2026-11-17, a maximum of 90 multiple-choice and performance-based items in
  90 minutes, pass mark 750/900, and the same five domains and weights
  (16/24/19/27/14%), with V8's retirement estimated about three years after
  launch. The free 10-question practice page is still labelled V7 (retiring
  version) and no V8 set is mentioned; the V8 page offers only paid
  CertMaster Practice and the exam objectives, so calibration stays at 3. No
  V8 DoD 8140 statement found. Scores, total and rank unchanged (5th, above
  CC on the higher demand score).
  Re-checked 2027-01-02: the V8 page still lists SY0-801, launched 2026-11-17,
  a maximum of 90 multiple-choice and performance-based items in 90 minutes,
  pass mark 750/900, and the same five domains and weights (16/24/19/27/14%).
  V7 still retires on 2027-06-11 in English and 2027-08-13 in translation. CompTIA
  now publishes a free page of 17 V8 practice questions with an answer key and
  no sign-up, next to the 10 for V7, so calibration moves from 3 to 4, as for
  CySA+ (total 23 to 24). No V8 DoD 8140 statement or holder count on the page.
  Rank unchanged (4th, now ahead of CC on the total).
- **CC:** very large candidate pool from ISC2's free-exam programmes, so
  learners are less likely to pay. Checked 2026-10-27: ISC2 delivers CC as an
  adaptive (CAT) exam, and a refreshed outline took effect on 2026-09-01 with
  five domains (Security Principles, Security Governance, IAM Concepts,
  Networking and Cloud Security Concepts, Security Operations and Incident
  Response); the outline page text we fetched shows no domain weights, while
  Codex's review reads 24 / 17.3 / 20 / 21.3 / 17.3 percent on it, so a recipe
  would need them confirmed from the official outline first. Item count and
  item types (multiple choice plus any advanced items) also need confirming. ISC2 links an official CC practice quiz for
  calibration. ISC2 announced in April 2026 that its One Million Certified in
  Cybersecurity free course-and-exam programme is concluding, so more
  candidates will pay for the exam: willingness to pay moves from 1 to 2
  (total 22 to 23). It ties Security+ on 23 and stays below it on demand, so
  the rank is unchanged. Re-checked 2026-11-10: the outline page still shows
  the 2026-09-01 effective date and the same five domains, but its weights and
  exam-format sections did not render, so the weights and item count still
  need confirming from the outline PDF before a recipe. The CC page now sells
  the exam as "Exam Only" (365-day window, one attempt) or with a second
  attempt, and still links the free official CC practice quiz ("CC Knowledge
  Check") and flash cards, so calibration stays at 4. Scores, total and rank
  unchanged.
  Re-checked 2026-12-19: the outline page is still headed "effective
  September 1, 2026" with the same five domains and no outline change
  announced. Its weights and format panels did not render in the page text,
  but the official English outline PDF (page 3, [CC outline PDF](https://edge.sitecorecloud.io/internationf173-xmc4e73-prodbc0f-9660/media/Project/ISC2/Main/Media/documents/exam-outlines/2026/EXAMS-CC_Exam_Outline-English-Revised-01-2026-Final.pdf))
  confirms them: CAT, 100-125 items in 2 hours, multiple choice and advanced
  item types, pass mark 700/1000, average weights 24 / 17.3 / 20 / 21.3 /
  17.3 percent (closes the earlier "weights to confirm" gap; the earlier
  page-rendering failures above stay as history). The CC page still sells "Exam Only" (365-day
  window, one attempt) or two attempts, links the CC Knowledge Check and flash
  cards, and mentions no free-exam programme or holder count. Calibration
  stays at 4 and pay at 2. Scores, total and rank unchanged (6th, below
  Security+ on the lower demand score).
- **CEH:** high name recognition in job postings; EC-Council publishes fewer
  official samples, so calibration is weaker. Checked 2026-10-28: the current
  version is CEH v13 ("CEH AI"); the knowledge exam is 125 multiple-choice
  questions in 4 hours, with a pass mark set per form between 60% and 85%. An
  optional 6-hour practical (20 challenges) leads to CEH Master and is not
  needed for CEH itself, so fit stays at 5. The issuer's page lists the exam's
  topic areas but no domain weights. EC-Council does publish an
  [official exam blueprint v5](https://cert.eccouncil.org/wp-content/uploads/2024/04/CEH-Exam-Blueprint-v5.pdf)
  (April 2024) with nine domains weighted 6/17/15/24/14/5/10/5/5%; whether it
  is the blueprint for v13 still needs confirming before a recipe uses it. The
  issuer also offers a free
  [50-question CEH assessment](https://www.eccouncil.org/train-certify/ceh-assessment/),
  but only after submitting name, email and phone, so its items cannot be
  inspected without handing over personal data; calibration stays at 2 for
  that access limit, not for an absence of samples. It cites over 22,000 LinkedIn job listings (September 2024) and mapping
  to 45+ job roles, so demand stays at 4. Scores, total and rank unchanged.
  Re-checked 2026-11-11: the CEH page still presents v13 ("CEH AI") with the
  same 125-question, 4-hour knowledge exam (pass mark 60% to 85% by form) and
  the optional 6-hour, 20-challenge practical for CEH Master; no v14 is
  announced (the FAQ says releases come every 12 to 18 months). The page
  names its exam domains only in general terms (threats and attack vectors,
  detection, prevention, procedures and methodologies) with no weights, so
  blueprint v5 is still the only official weight source and its fit with v13
  still needs confirming. It still cites over 22,000 LinkedIn job listings
  (September 2024) and 45+ roles; its two holder figures ("4 million certified
  learners" and "over 400,000 certified professionals") are not reconciled, so
  neither is used. Scores, total and rank unchanged.
  Re-checked 2026-11-22: the CEH page still presents "CEH AI", version 13,
  with no v14 announced. It now gives no exam format or weights at all (only
  "20 learning modules covering over 550 attack techniques" and a "CEH AI MCQ
  Exam" in a retake footnote), so the 125-question, 4-hour format rests on the
  2026-11-11 check and blueprint v5 is still the only weight source. The
  22,000-listing figure is gone; the page now cites "92% of employers prefer
  CEH graduates" (an issuer survey, not job-posting data) and 45+ mapped job
  roles, so demand stays at 4 on the earlier evidence. No free samples on the
  page. Scores, total and rank unchanged.
  Re-checked 2026-12-24: the CEH page again shows the format ("Currently on
  Version 13", releases every 12 to 18 months, no v14 announced): a 125-question
  multiple-choice knowledge exam in 4 hours, pass mark 60% to 85% by form, and
  the optional 6-hour, 20-challenge practical. The credential page lists
  topics without weights; the public blueprint v5 is still the only source
  that lists them. The page again cites an issuer-reported count of over
  22,000 LinkedIn job listings (September 2024), so demand stays at 4.
  EC-Council keeps a separate
  [CEH self-assessment page](https://www.eccouncil.org/train-certify/ceh-assessment/)
  and sells [exam-prep assessments](https://store.eccouncil.org/product/ceh-exam-prep/),
  but there are still no openly published, keyed sample items to calibrate
  on, so calibration stays at 2. Scores, total and rank unchanged.
- **CySA+:** CompTIA's analyst-level exam. Checked 2026-10-29: V4 (CS0-004)
  launched on 2026-06-23 with up to 85 multiple-choice and performance-based
  items in 165 minutes, pass mark 750/900, over four domains (Security
  Operations 34%, Vulnerability Management 26%, Incident Response and
  Management 24%, Reporting and Communication 16%); V3 (CS0-003,
  33/30/20/17%) retires in English on 2026-12-22, so a recipe should be built
  on V4. Its performance-based items (SIEM alerts, logs, indicators of
  compromise) cannot be practised here, so fit stays at 3. CompTIA publishes a
  free official set of 10 V4 practice questions with answers on its
  practice-questions page, so calibration stays at 4 (merge run, after Codex's
  review). Scores, total (20) and rank (8th, ahead of SSCP and CGRC on the
  higher demand score) unchanged.
  Re-checked 2026-11-12: the V4 page still gives CS0-004, launched
  2026-06-23, up to 85 questions in 165 minutes, pass mark 750/900, and the
  same four weights (34/26/24/16%); the V3 page still gives the English
  retirement of CS0-003 on 2026-12-22. The free official page of 10 V4
  practice questions is still published, with an answer key and no sign-up,
  so calibration stays at 4. Scores, total and rank unchanged.
  Re-checked 2026-11-23: the V4 page still gives CS0-004, launched
  2026-06-23, up to 85 questions in 165 minutes, pass mark 750/900, and the
  same four weights (34/26/24/16%); it no longer states the question types,
  so performance-based items rest on the earlier check (fit stays at 3). The
  V3 page still gives the English retirement on 2026-12-22. The free official
  set of 10 V4 practice questions with answers is still published. No price
  or demand figures on the page. Scores, total and rank unchanged.
  Re-checked 2026-12-03: the V4 page still gives CS0-004, launched
  2026-06-23, a maximum of 85 questions in 165 minutes, pass mark 750/900,
  and the same four weights (34/26/24/16%); it still does not state question
  types or a price, so performance-based items rest on earlier checks (the V3
  page still describes its own exam as multiple choice and performance-based),
  and fit stays at 3. The V3 page now gives both retirements: English on
  2026-12-22, Japanese, Portuguese and Spanish on 2027-03-23. The free official
  set of 10 V4 practice questions with an answer key and no sign-up is still
  published, so calibration stays at 4. Scores, total and rank unchanged (8th,
  ahead of SSCP and CGRC on the higher demand score).
- **CGRC:** solid but smaller market; kept as the tail of the queue. Checked
  2026-11-01: 125 items in 3 hours, multiple choice and advanced item types,
  pass mark 700/1000, on the outline in force since 2024-06-15 with seven
  domains (Security and Privacy Governance, Risk Management, and Compliance
  Program 16%, Scope of the System 10%, Selection and Approval of Framework,
  Security, and Privacy Controls 14%, Implementation of Security and Privacy
  Controls 17%, Assessment/Audit of Security and Privacy Controls 16%, System
  Compliance 14%, Compliance Maintenance 13%). The outline does not say whether
  delivery is adaptive or linear. The CGRC page lists U.S. DoDM 8140.03 approval
  and links an official
  [CGRC knowledge check](https://cloud.connect.isc2.org/cgrc-quiz), which, like
  the CCSP and SSCP quizzes, was not read through a page fetch, so calibration
  stays at 3. ISC2 publishes no CGRC holder count, so demand stays at 2. Scores
  and total (20) unchanged; it ranks 10th, below SSCP, which ties on total and
  demand and now has the older Checked date. Since SSCP's re-check on
  2026-11-13, CGRC has the older Checked date and ranks 9th.
  Re-checked 2026-11-14: the outline page still shows the seven domains of the
  outline effective 2024-06-15, with no outline change announced (its format and
  weight panels did not load through a page fetch, so the 2026-11-01 figures
  stand). ISC2 announced on 2026-01-14 that CGRC passed 5,000 holders
  worldwide, a small audience next to CISSP or CISM, so demand stays at 2.
  Scores and total (20) unchanged; it moves from 9th to 10th, as SSCP now has
  the older Checked date.
  Re-checked 2026-11-25: the outline page still shows the outline effective
  2024-06-15 and its seven domains, with no outline change announced. Its
  weight and format panels again did not load through a page fetch, so the
  weights, item count, duration and pass mark rest on the 2026-11-01 check. The
  CGRC page still lists U.S. DoDM 8140.03 approval and links the official CGRC
  knowledge check and flash cards; the quiz itself was not read, so calibration
  stays at 3. No holder count on the page, so demand stays at 2 on the 5,000
  figure from January 2026. Scores and total (20) unchanged; it moves from 9th
  to 10th, as SSCP now has the older Checked date.
  Re-checked 2026-12-06: the outline page still shows the outline effective
  2024-06-15 and its seven domains, with no outline change announced; its
  weight and format panels again did not render through a page fetch, so the
  weights, item count, duration and pass mark rest on the 2026-11-01 check.
  The self-study page names free interactive flash cards as its free resource
  and lists no free practice quiz, so calibration stays at 3. No new holder
  figure since the 5,000 announced in January 2026, so demand stays at 2.
  Scores and total (20) unchanged; it moves from 9th to 10th, as SSCP now has
  the older Checked date.
- **SSCP:** ISC2's practitioner-level operations exam; shares ground with
  CISSP and CCSP. Checked 2026-10-31: adaptive (CAT) since 2025-10-01, 100 to
  125 items in 2 hours, multiple choice and advanced item types, pass mark
  700/1000. The outline in force since 2025-10-01 has seven domains (Security
  Concepts and Practices 16%, Access Controls 15%, Risk Identification,
  Monitoring and Analysis 15%, Incident Response and Recovery 14%,
  Cryptography 9%, Network and Communications Security 16%, Systems and
  Application Security 15%). Like CCSP it mixes multiple choice with some
  advanced item types, so fit stays at 5. ISC2 lists an official
  [SSCP quiz](https://cloud.connect.isc2.org/sscp-quiz) in its
  [knowledge-check directory](https://www.isc2.org/certifications/quizzes),
  but its items could not be read through a page fetch, so calibration stays
  at 3, as for CCSP. The SSCP page says it meets DoDM 8140.03 and, paired with
  Security+, gives full DoD 8140 operational qualification; ISC2 publishes no
  SSCP holder count (its member counts page gives only the total of more than
  270,000), so demand stays at 2. Scores and total (20) unchanged; it ranked
  10th until CGRC was checked on 2026-11-01; it is now 9th. Re-checked 2026-11-13:
  the outline PDF still gives the 2025-10-01 effective date, CAT delivery, 100
  to 125 items in 2 hours, 700/1000, multiple choice and advanced item types,
  and the same seven weights; the outline page lists the same seven domains
  and announces no new outline. The SSCP page still shows DoDM 8140.03
  approval and the pairing with Security+, publishes no holder count, and sells
  the exam as one attempt or two; the quiz directory rendered no quiz listings
  through a page fetch, so calibration stays at 3 and demand at 2. Scores and
  total (20) unchanged; it moves from 9th to 10th, as CGRC now has the older
  Checked date.
  Since CGRC's re-check on 2026-11-14, SSCP has the older Checked date and
  ranks 9th.
- **CSSLP:** ISC2's secure software exam; shares ground with CISSP's software
  development security domain. Added 2026-12-28 to replace CISM, which went
  live (recipe since 2026-12-23). The outline page shows eight domains on the
  outline effective 2023-09-15 but not the item count, duration or weights in
  its text, so those and every score are *to verify*. Scores are a first
  estimate in line with the other smaller ISC2 exams (SSCP, CGRC); it ranks
  last until a daily run checks it.
  Checked 2026-12-29: the outline page still shows the outline effective
  2023-09-15 and its eight domains, with no outline change announced (each
  domain now carries a short AI-related note); its format and weight panels
  did not render through a page fetch, but the page's HTML carries its
  examination tables and links the official English outline PDF (November
  2023, effective 2023-09-15,
  [CSSLP outline PDF](https://edge.sitecorecloud.io/internationf173-xmc4e73-prodbc0f-9660/media/Project/ISC2/Main/Media/documents/exam-outlines/CSSLP-Exam-Outline-November-2023-English.pdf)).
  Both give 125 items in 3 hours, multiple choice and advanced item types,
  pass mark 700/1000, and eight domains: Secure Software
  Concepts 12%, Secure Software Lifecycle Management 11%, Secure Software
  Requirements 13%, Secure Software Architecture and Design 15%, Secure
  Software Implementation 14%, Secure Software Testing 14%, Secure Software
  Deployment, Operations, Maintenance 11%, Secure Software Supply Chain 10%.
  Neither says whether delivery is adaptive or linear. Like SSCP and CGRC it
  mixes multiple choice with some advanced item types, so fit stays at 5. The
  CSSLP page lists U.S. DoDM 8140.03 approval and links a "Think like a
  CSSLP?" quiz and flash cards (the flash-card link leads to a sign-up form);
  the quiz items were not read, so calibration stays at 3. The standard U.S.
  price is $599 (as for CCSP and CGRC), so pay stays at 4. ISC2's
  [2024 Annual Report](https://edge.sitecorecloud.io/internationf173-xmc4e73-prodbc0f-9660/media/Project/ISC2/Main/Media/documents/annual-report/CORP-ISC2-Annual-Report-2024.pdf)
  (page 10, "2024 Certification Counts") gives 3,687 CSSLP certifications
  for 2024, fewer than CGRC's 4,720 in the same table, so demand stays at 2.
  Scores and total (20) unchanged; it stays 10th, tying SSCP and CGRC on
  total and demand with the newest Checked date.

## Changes

| Date | Change | Why |
|---|---|---|
| 2026-10-18 | Queue created | Owner asked for a ranked queue of 10 candidates |
| 2026-10-18 | CISM row verified: format and weights confirmed, *to verify* dropped; scores and rank unchanged | ISACA [exam content outline](https://www.isaca.org/credentialing/cism/cism-exam-content-outline), [2026 outline press release](https://www.isaca.org/about-us/newsroom/press-releases/2026/isaca-updates-cism-exam-content-outline-factoring-in-todays-technologies-security-responsibilities), [practice quiz](https://www.isaca.org/credentialing/cism/cism-practice-quiz) |
| 2026-10-19 | CISA row verified: format and weights confirmed, *to verify* dropped; demand 4 to 5 (total 27 to 29), rank unchanged | ISACA [exam content outline](https://www.isaca.org/credentialing/cisa/cisa-exam-content-outline), [2024 outline press release](https://www.isaca.org/about-us/newsroom/press-releases/2024/isacas-cisa-exam-updated-to-reflect-innovations-and-evolving-technologies-impacting-it-audit), [practice quiz](https://www.isaca.org/credentialing/cisa/cisa-practice-quiz) |
| 2026-10-24 | CRISC row verified: format and weights confirmed, *to verify* dropped; scores, total and rank unchanged | ISACA [exam content outline](https://www.isaca.org/credentialing/crisc/crisc-exam-content-outline), [2025 outline press release](https://www.isaca.org/about-us/newsroom/press-releases/2025/isaca-updates-cdpse-and-crisc-exams-to-reflect-latest-risk-and-privacy-priorities), [practice quiz](https://www.isaca.org/credentialing/crisc/crisc-practice-quiz) |
| 2026-10-24 | CCSP row verified: format (CAT, 100-150 items) and weights confirmed, *to verify* dropped; scores, total and rank unchanged | ISC2 [exam outline (effective 2026-08-01)](https://edge.sitecorecloud.io/internationf173-xmc4e73-prodbc0f-9660/media/Project/ISC2/Main/Media/documents/exam-outlines/EXAMS-CCSP-Exam-Outline-English-01-2026-V2.pdf), [CCSP exam page](https://www.isc2.org/certifications/ccsp/ccsp-exam), [outline refresh notice](https://www.isc2.org/Insights/2026/06/isc2-ccsp-exam-outline-revised), [CAT notice](https://www.isc2.org/Insights/2025/07/ccsp-exam-going-cat), [CCSP quiz](https://cloud.connect.isc2.org/ccsp-quiz) |
| 2026-10-26 | Security+ row verified: format, V8 weights and launch date confirmed, *to verify* dropped; calibration 4 to 3 (no free official samples found; total 24 to 23), rank unchanged | CompTIA [Security+ V7 page](https://www.comptia.org/en-us/certifications/security/v7/), [Security+ V8 page](https://www.comptia.org/en-us/certifications/security/v8/) |
| 2026-10-27 | CC row verified: CAT format and the 2026-09-01 outline's five domains confirmed, *to verify* dropped; pay 1 to 2 as the free programme concludes (total 22 to 23), rank unchanged | ISC2 [CC exam outline](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), [CC page and practice quiz](https://www.isc2.org/certifications/cc), [CAT page](https://www.isc2.org/certifications/computerized-adaptive-testing), [One Million Certified in Cybersecurity conclusion](https://www.isc2.org/Insights/2026/04/one-million-certified-cyber-conclusion) |
| 2026-10-28 | CEH row verified: v13 format (125 MCQ, 4 hours, 60-85% pass mark) confirmed, *to verify* dropped; no official domain weights or free samples found; scores, total and rank unchanged | EC-Council [CEH page](https://www.eccouncil.org/train-certify/certified-ethical-hacker-ceh/) |
| 2026-10-28 | Merge run (Codex review): CEH row corrected to cite the official blueprint v5 weights and the form-gated 50-question assessment; scores unchanged | EC-Council [blueprint v5](https://cert.eccouncil.org/wp-content/uploads/2024/04/CEH-Exam-Blueprint-v5.pdf), [CEH assessment](https://www.eccouncil.org/train-certify/ceh-assessment/) |
| 2026-10-29 | CySA+ row verified: V4 format, weights and launch date confirmed, *to verify* dropped; free official V4 practice questions found, so calibration stays at 4; scores, total and rank unchanged | CompTIA [CySA+ V4 practice questions](https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v4/practice-questions/), [CySA+ V4 page](https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v4/), [CySA+ V3 page](https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v3/), [CySA+ V4 FAQ](https://www.comptia.org/en-eu/blog/the-new-comptia-cybersecurity-analyst-cysa-your-questions-answered/) |
| 2026-10-31 | SSCP row verified: CAT format (100-125 items, 2 hours, MCQ and advanced types), seven domains and weights of the 2025-10-01 outline confirmed, *to verify* dropped; official quiz found but not readable, so calibration stays at 3; no SSCP holder count published, so demand stays at 2; scores and total unchanged, rank 9 to 10 (CGRC has the older Checked date) | ISC2 [exam outline (effective 2025-10-01)](https://edge.sitecorecloud.io/internationf173-xmc4e73-prodbc0f-9660/media/Project/ISC2/Main/Media/documents/exam-outlines/MAR-EXAMS-SSCP-Exam_Outline-English---10012025---FINAL.pdf), [outline page](https://www.isc2.org/certifications/sscp/sscp-certification-exam-outline), [SSCP page](https://www.isc2.org/certifications/sscp), [CAT notice](https://www.isc2.org/Insights/2025/05/computerized-adaptive-testing-examination-format-updates), [SSCP quiz](https://cloud.connect.isc2.org/sscp-quiz), [member counts](https://www.isc2.org/About/Member-Counts) |
| 2026-11-01 | CGRC row verified: format (125 items, 3 hours, MCQ and advanced types, 700/1000) and the 2024-06-15 outline's seven domains and weights confirmed, *to verify* dropped; official knowledge check found but not readable, so calibration stays at 3; no holder count published, so demand stays at 2; scores and total unchanged, rank 9 to 10 (SSCP now has the older Checked date) | ISC2 [exam outline PDF (effective 2024-06-15)](https://edge.sitecorecloud.io/internationf173-xmc4e73-prodbc0f-9660/media/Project/ISC2/Main/Media/documents/exam-outlines/CGRC-Exam_Outline-English.pdf), [outline page](https://www.isc2.org/certifications/cgrc/cgrc-certification-exam-outline), [CGRC page](https://www.isc2.org/certifications/cgrc), [CGRC knowledge check](https://cloud.connect.isc2.org/cgrc-quiz) |
| 2026-11-02 | CISM row re-checked on the eve of the 2026-11-03 outline: current 17/20/33/30% and new 18/20/33/29% weights, 150 questions and the free practice quiz confirmed; scores, total and rank unchanged | ISACA [exam content outline](https://www.isaca.org/credentialing/cism/cism-exam-content-outline), [2026 outline press release](https://www.isaca.org/about-us/newsroom/press-releases/2026/isaca-updates-cism-exam-content-outline-factoring-in-todays-technologies-security-responsibilities), [practice quiz](https://www.isaca.org/credentialing/cism/cism-practice-quiz) |
| 2026-11-03 | CISA row re-checked: 150 questions, five domains at 18/18/12/26/26% and the free 10-question practice quiz confirmed, no outline change announced; holder figure now "more than 200,000"; scores, total and rank unchanged | ISACA [exam content outline](https://www.isaca.org/credentialing/cisa/cisa-exam-content-outline), [practice quiz](https://www.isaca.org/credentialing/cisa/cisa-practice-quiz) |
| 2026-11-07 | CRISC row re-checked: 150 questions, four domains at 26/22/32/20% and the free 10-question practice quiz confirmed, no outline change announced; scores, total and rank unchanged | ISACA [exam content outline](https://www.isaca.org/credentialing/crisc/crisc-exam-content-outline), [practice quiz](https://www.isaca.org/credentialing/crisc/crisc-practice-quiz) |
| 2026-11-08 | CCSP row re-checked: 2026-08-01 outline (CAT, 100-150 items, 3 hours, 700/1000, six weights 17/20/17/16/17/13%) confirmed, no outline change announced; quiz and holder count still not readable; scores, total and rank unchanged | ISC2 [exam outline (effective 2026-08-01)](https://edge.sitecorecloud.io/internationf173-xmc4e73-prodbc0f-9660/media/Project/ISC2/Main/Media/documents/exam-outlines/EXAMS-CCSP-Exam-Outline-English-01-2026-V2.pdf), [outline page](https://www.isc2.org/certifications/ccsp/ccsp-certification-exam-outline), [CCSP exam page](https://www.isc2.org/certifications/ccsp/ccsp-exam), [CCSP page](https://www.isc2.org/certifications/ccsp) |
| 2026-11-09 | Security+ row re-checked: V8 launch on or around 2026-11-17 and the V7 format, weights and 2027-06-11 retirement confirmed; V8 page not fetchable, so V8 weights not re-read; no free official samples; scores, total and rank unchanged | CompTIA [Security+ page](https://www.comptia.org/en-us/certifications/security/), [Security+ V7 page](https://www.comptia.org/en-em/certifications/security/v7/), [Security+ V8 page](https://www.comptia.org/en-us/certifications/security/v8/) |
| 2026-11-10 | CC row re-checked: 2026-09-01 outline and five domain names confirmed, weights and item count still not readable on the page; official practice quiz still linked and exam sold as a paid attempt; scores, total and rank unchanged. Security+ Checked date set to 2026-11-09 to match the previous re-check | ISC2 [CC exam outline](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), [CC page](https://www.isc2.org/certifications/cc), [CC self-study resources](https://www.isc2.org/certifications/cc/cc-self-study-resources) |
| 2026-11-11 | CEH row re-checked: v13 format (125 MCQ, 4 hours, 60-85% pass mark, optional practical) confirmed, no v14 announced; still no domain weights on the issuer page, so blueprint v5 remains the weight source to confirm; scores, total and rank unchanged | EC-Council [CEH page](https://www.eccouncil.org/train-certify/certified-ethical-hacker-ceh/), [blueprint v5](https://cert.eccouncil.org/wp-content/uploads/2024/04/CEH-Exam-Blueprint-v5.pdf) |
| 2026-11-12 | CySA+ row re-checked: V4 (CS0-004) format, weights and the V3 English retirement on 2026-12-22 confirmed; the free official 10 V4 practice questions still published; scores, total and rank unchanged | CompTIA [CySA+ V4 page](https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v4/), [V4 practice questions](https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v4/practice-questions/), [CySA+ V3 page](https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v3/) |
| 2026-11-13 | SSCP row re-checked: 2025-10-01 outline (CAT, 100-125 items, 2 hours, 700/1000, MCQ and advanced types, seven weights 16/15/15/14/9/16/15%) confirmed, no outline change announced; no holder count, quiz not readable; scores and total unchanged, rank 9 to 10 (CGRC now has the older Checked date) | ISC2 [exam outline (effective 2025-10-01)](https://edge.sitecorecloud.io/internationf173-xmc4e73-prodbc0f-9660/media/Project/ISC2/Main/Media/documents/exam-outlines/MAR-EXAMS-SSCP-Exam_Outline-English---10012025---FINAL.pdf), [outline page](https://www.isc2.org/certifications/sscp/sscp-certification-exam-outline), [SSCP page](https://www.isc2.org/certifications/sscp), [quiz directory](https://www.isc2.org/certifications/quizzes) |
| 2026-11-14 | CGRC row re-checked: seven domains of the 2024-06-15 outline confirmed, no outline change announced; ISC2 reports 5,000 holders worldwide (2026-01-14), so demand stays at 2; scores and total unchanged, rank 9 to 10 (SSCP now has the older Checked date) | ISC2 [outline page](https://www.isc2.org/certifications/cgrc/cgrc-certification-exam-outline), [CGRC page](https://www.isc2.org/certifications/cgrc), [5,000 holders announcement](https://www.isc2.org/insights/2026/01/isc2-cgrc-credential-surpasses-5000-global-members) |
| 2026-11-15 | CISM row re-checked: outline page still shows the pre-2026-11-03 weights (17/20/33/30%) and the "will be updated effective 3 November 2026" notice, so the new outline is not yet published on that page (new weights per ISACA's announcement, detailed verification pending); 150 questions and the free 10-question practice quiz confirmed; scores, total and rank unchanged | ISACA [exam content outline](https://www.isaca.org/credentialing/cism/cism-exam-content-outline), [outline update announcement](https://www.isaca.org/about-us/newsroom/press-releases/2026/isaca-updates-cism-exam-content-outline-factoring-in-todays-technologies-security-responsibilities), [practice quiz](https://www.isaca.org/credentialing/cism/cism-practice-quiz) |
| 2026-11-16 | CISA row re-checked: 150 questions and five domains at 18/18/12/26/26% confirmed on the outline page, no outline update notice; the free 10-question practice quiz is still published; scores, total and rank unchanged | ISACA [exam content outline](https://www.isaca.org/credentialing/cisa/cisa-exam-content-outline), [practice quiz](https://www.isaca.org/credentialing/cisa/cisa-practice-quiz) |
| 2026-11-17 | CRISC row re-checked: 150 questions and four domains at 26/22/32/20% confirmed on the outline page, no outline update notice; the free 10-question practice quiz is still published; scores, total and rank unchanged | ISACA [exam content outline](https://www.isaca.org/credentialing/crisc/crisc-exam-content-outline), [practice quiz](https://www.isaca.org/credentialing/crisc/crisc-practice-quiz) |
| 2026-11-18 | CCSP row re-checked: outline page still dated 2026-08-01 with the same six domains, no outline change announced; exam page still lists 100-150 items in 3 hours; weights and quiz render client-side, so they rest on the outline PDF checked 2026-11-08; scores, total and rank unchanged | ISC2 [outline page](https://www.isc2.org/certifications/ccsp/ccsp-certification-exam-outline), [CCSP exam page](https://www.isc2.org/certifications/ccsp/ccsp-exam), [outline refresh notice](https://www.isc2.org/Insights/2026/06/isc2-ccsp-exam-outline-revised) |
| 2026-11-19 | Security+ row re-checked: V8 (SY0-801) page live with the 2026-11-17 launch date, format and weights confirmed and listed in outline order (16/24/19/27/14%); still no free official samples; scores, total and rank unchanged | CompTIA [Security+ V8 page](https://www.comptia.org/en-us/certifications/security/v8/) |
| 2026-11-21 | CC row re-checked: 2026-09-01 outline and its five domains confirmed, no outline change announced; weights, item count and price still render client-side and are not readable; the official CC practice quiz is still linked and no free-exam programme is mentioned; scores, total and rank unchanged | ISC2 [CC exam outline](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), [CC page](https://www.isc2.org/certifications/cc), [CC self-study resources](https://www.isc2.org/certifications/cc/cc-self-study-resources) |
| 2026-11-22 | CEH row re-checked: still v13 ("CEH AI"), no v14 announced; the CEH page no longer lists exam format, weights or the job-listing count, so those rest on earlier checks; demand evidence now an issuer survey (92% of employers prefer CEH) and 45+ mapped roles; scores, total and rank unchanged | EC-Council [CEH page](https://www.eccouncil.org/train-certify/certified-ethical-hacker-ceh/) |
| 2026-11-23 | CySA+ row re-checked: V4 (CS0-004) format and weights and the V3 English retirement on 2026-12-22 confirmed; the V4 page no longer lists question types, so the performance-based items rest on earlier checks; the 10 free official V4 practice questions still published; scores, total and rank unchanged | CompTIA [CySA+ V4 page](https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v4/), [V4 practice questions](https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v4/practice-questions/), [CySA+ V3 page](https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v3/) |
| 2026-11-24 | SSCP row re-checked: outline effective 2025-10-01 and its seven domains confirmed, no outline change announced; the outline and SSCP pages no longer show format or weights in their text, so the CAT format (100-125 items, 2 hours) and weights rest on the 2025-10-01 outline PDF and earlier checks; the SSCP page adds DoD 8140.03 approval; no holder count and the knowledge-check list did not load, so demand stays at 2 and calibration at 3; scores and total unchanged, rank 9 to 10 (CGRC now has the older Checked date) | ISC2 [outline page](https://www.isc2.org/certifications/sscp/sscp-certification-exam-outline), [SSCP page](https://www.isc2.org/certifications/sscp), [knowledge checks](https://www.isc2.org/certifications/quizzes) |
| 2026-11-25 | CGRC row re-checked: outline effective 2024-06-15 and its seven domains confirmed, no outline change announced; weights and format panels still do not load in the page text, so they rest on the 2026-11-01 check; DoDM 8140.03 approval and the official CGRC knowledge check still listed; no holder count, so demand stays at 2 and calibration at 3; scores and total unchanged, rank 9 to 10 (SSCP now has the older Checked date) | ISC2 [CGRC outline page](https://www.isc2.org/certifications/cgrc/cgrc-certification-exam-outline), [CGRC page](https://www.isc2.org/certifications/cgrc), [CGRC knowledge check](https://cloud.connect.isc2.org/cgrc-quiz) |
| 2026-11-26 | CISM row re-checked: the outline page now shows the new outline (150 questions, 18/20/33/29%) and no longer carries the "will be updated effective 3 November 2026" notice, so the weights are verified on the outline itself and a recipe can cite it; ISACA gives more than 107,000 holders since 2002; the free 10-question practice quiz is still live; scores, total and rank unchanged | ISACA [exam content outline](https://www.isaca.org/credentialing/cism/cism-exam-content-outline), [practice quiz](https://www.isaca.org/credentialing/cism/cism-practice-quiz) |
| 2026-11-27 | CISA row re-checked: 150 questions, five domains and weights 18/18/12/26/26% confirmed, no outline change announced; "more than 200,000" holders; the free 10-question practice quiz still live at exam difficulty; scores, total and rank unchanged | ISACA [exam content outline](https://www.isaca.org/credentialing/cisa/cisa-exam-content-outline), [practice quiz](https://www.isaca.org/credentialing/cisa/cisa-practice-quiz) |
| 2026-11-28 | CRISC row re-checked: 150 questions and four domains at 26/22/32/20% confirmed on the outline page, no outline update notice; "more than 46,000" people certified since 2010, so demand stays at 3; the free 10-question practice quiz is still published; scores, total and rank unchanged | ISACA [exam content outline](https://www.isaca.org/credentialing/crisc/crisc-exam-content-outline), [practice quiz](https://www.isaca.org/credentialing/crisc/crisc-practice-quiz) |
| 2026-11-29 | CCSP row re-checked: outline page still shows the 2026-08-01 outline with the same six domains and no outline change announced; exam page still lists 100-150 items in 3 hours; weights, CAT wording, passing score and holder count render client-side or are not shown, so they rest on the outline PDF checked 2026-11-08; no free quiz linked from these pages; scores, total and rank unchanged | ISC2 [outline page](https://www.isc2.org/certifications/ccsp/ccsp-certification-exam-outline), [CCSP exam page](https://www.isc2.org/certifications/ccsp/ccsp-exam), [CCSP page](https://www.isc2.org/certifications/ccsp) |
| 2026-11-30 | Security+ row re-checked: V8 (SY0-801, launched 2026-11-17) still up to 90 MCQ and performance-based items in 90 minutes, 750/900, 16/24/19/27/14%; V7 retires 2027-06-11 (English) and 2027-08-13 (translations); a free 10-question official practice set exists for V7 only, none for V8, so calibration stays at 3; scores, total and rank unchanged | CompTIA [Security+ V8 page](https://www.comptia.org/en-us/certifications/security/v8/), [Security+ page](https://www.comptia.org/en-us/certifications/security/), [practice questions (V7)](https://comptia.org/en-us/certifications/security/practice-questions), [8140 post](https://www.comptia.org/en-us/blog/what-8140-means-for-companies-working-with-dod/) |
| 2026-12-01 | CC row re-checked: outline page still headed "effective September 1, 2026" with the same five domains (Security Principles; Security Governance; IAM Concepts; Networking and Cloud Security Concepts; Security Operations and Incident Response), no later outline change announced; weights, item count, CAT wording, passing score and price are not readable on these pages; the official CC practice quiz and free flash cards are still linked, and no free-exam programme or holder count is mentioned; scores, total and rank unchanged | ISC2 [CC exam outline](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), [CC page](https://www.isc2.org/certifications/cc), [CC self-study resources](https://www.isc2.org/certifications/cc/cc-self-study-resources) |
| 2026-12-02 | CEH row re-checked: the CEH page is still "CEH AI", version 13, with no v14 announced; it still gives no exam format, weights or free samples (only "20 learning modules" and a "CEH AI MCQ Exam" retake note), so format and weights rest on earlier checks and blueprint v5; the assessment page could not be loaded from here; demand evidence is still issuer survey figures (92% of employers prefer CEH, 45+ mapped roles); scores, total and rank unchanged | EC-Council [CEH page](https://www.eccouncil.org/train-certify/certified-ethical-hacker-ceh/) |
| 2026-12-03 | CySA+ row re-checked: V4 (CS0-004) format (max 85 questions, 165 minutes, 750/900) and weights 34/26/24/16% confirmed; V3 retires in English on 2026-12-22 and in Japanese, Portuguese and Spanish on 2027-03-23; question types still not stated on the V4 page; the 10 free official V4 practice questions with answer key still published; scores, total and rank unchanged | CompTIA [CySA+ V4 page](https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v4/), [V4 practice questions](https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v4/practice-questions/), [CySA+ V3 page](https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v3/) |
| 2026-12-04 | SSCP row re-checked: outline effective 2025-10-01 and its seven domains confirmed, no outline change announced; the outline and SSCP pages still show no format, weights or holder count in their text, so the CAT format (100-125 items, 2 hours) and weights rest on the 2025-10-01 outline PDF and earlier checks; DoDM 8140.03 approval still listed; no free knowledge check linked from either page, so demand stays at 2 and calibration at 3; scores and total unchanged, rank 9 to 10 (CGRC now has the older Checked date) | ISC2 [outline page](https://www.isc2.org/certifications/sscp/sscp-certification-exam-outline), [SSCP page](https://www.isc2.org/certifications/sscp) |
| 2026-12-06 | CGRC row re-checked: outline effective 2024-06-15 and its seven domains confirmed, no outline change announced; weights, item count, duration and pass mark still not readable from the page, so they rest on the 2026-11-01 check; self-study page lists free flash cards but no free practice quiz, so calibration stays at 3; no new holder figure (5,000 in January 2026), demand stays at 2; scores and total unchanged, rank 9 to 10 (SSCP now has the older Checked date) | ISC2 [outline page](https://www.isc2.org/certifications/cgrc/cgrc-certification-exam-outline), [self-study resources](https://www.isc2.org/certifications/cgrc/cgrc-self-study-resources), [5,000 holders post](https://www.isc2.org/insights/2026/01/isc2-cgrc-credential-surpasses-5000-global-members) |
| 2026-12-07 | CISM row re-checked: 150 questions, weights 18/20/33/29% and the free practice quiz confirmed, no new change announced; scores, total and rank unchanged | ISACA [exam content outline](https://www.isaca.org/credentialing/cism/cism-exam-content-outline), [practice quiz](https://www.isaca.org/credentialing/cism/cism-practice-quiz) |
| 2026-12-08 | CISA row re-checked: 150 questions, weights 18/18/12/26/26%, more than 200,000 holders and the free practice quiz confirmed, no outline change announced; scores, total and rank unchanged | ISACA [exam content outline](https://www.isaca.org/credentialing/cisa/cisa-exam-content-outline), [practice quiz](https://www.isaca.org/credentialing/cisa/cisa-practice-quiz) |
| 2026-12-09 | CRISC row re-checked: 150 questions and four domains at 26/22/32/20% confirmed on the outline page, no outline update notice; still "more than 46,000" certified since 2010, so demand stays at 3; the free 10-question practice quiz (same difficulty as the exam, per ISACA) is still published; scores, total and rank unchanged | ISACA [exam content outline](https://www.isaca.org/credentialing/crisc/crisc-exam-content-outline), [practice quiz](https://www.isaca.org/credentialing/crisc/crisc-practice-quiz), [CRISC page](https://www.isaca.org/credentialing/crisc) |
| 2026-12-10 | CCSP row re-checked: outline dated 2026-08-01 now readable in the page text, confirming CAT delivery, 100-150 items in 3 hours, 700/1000, multiple choice and advanced item types, and weights 17/20/17/16/17/13%; no outline change announced, no holder count or readable quiz, so demand stays at 4 and calibration at 3; scores, total and rank unchanged | ISC2 [outline page](https://www.isc2.org/certifications/ccsp/ccsp-certification-exam-outline), [CCSP page](https://www.isc2.org/certifications/ccsp) |
| 2026-12-11 | Security+ row re-checked: SY0-801 format (max 90 MCQ and performance-based items, 90 minutes, 750/900) and weights 16/24/19/27/14% confirmed; free practice questions still only for the retiring V7, so calibration stays at 3; scores, total and rank unchanged | CompTIA [Security+ V8 page](https://www.comptia.org/en-us/certifications/security/v8/), [practice questions](https://comptia.org/en-us/certifications/security/practice-questions) |
| 2026-12-19 | CC row re-checked: outline effective 2026-09-01 and its five domains confirmed, no outline change announced; format and weights confirmed from the official outline PDF (CAT, 100-125 items, 2 h, multiple choice and advanced items, 700/1000, weights 24/17.3/20/21.3/17.3), pending-weights note removed; exam still sold as one or two attempts, CC Knowledge Check and flash cards still linked, no free-exam programme or holder count mentioned; scores, total and rank unchanged | ISC2 [CC exam outline](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), [CC outline PDF](https://edge.sitecorecloud.io/internationf173-xmc4e73-prodbc0f-9660/media/Project/ISC2/Main/Media/documents/exam-outlines/2026/EXAMS-CC_Exam_Outline-English-Revised-01-2026-Final.pdf), [CC page](https://www.isc2.org/certifications/cc) |
| 2026-12-24 | CEH row re-checked: v13 still current, no v14 announced; 125 MCQ in 4 hours, pass mark 60-85% by form, optional practical confirmed; no weights on the credential page (public blueprint v5 still the only source); issuer-reported 22,000 LinkedIn listings (September 2024) figure back on the page, demand stays at 4; separate self-assessment page and paid exam-prep assessments, no openly keyed samples, calibration stays at 2; scores, total and rank unchanged | EC-Council [CEH page](https://www.eccouncil.org/train-certify/certified-ethical-hacker-ceh/), [self-assessment](https://www.eccouncil.org/train-certify/ceh-assessment/), [exam prep store](https://store.eccouncil.org/product/ceh-exam-prep/) |
| 2026-12-25 | CySA+ row re-checked: V4 (CS0-004) format (max 85 questions, 165 minutes, 750/900) and weights 34/26/24/16% confirmed on the V4 page; the V3 English retirement date (2026-12-22) has passed; the official V4 practice questions page is still published; the CS0-004 exam objectives confirm multiple-choice and performance-based questions; on 2026-12-25 CyberJobs.cc counted 196 of 6,238 open postings naming CySA+, ahead of SSCP (72) and CGRC (50), so demand stays at 3; scores, total and rank unchanged | CompTIA [CySA+ V4 page](https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v4/), [V4 practice questions](https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v4/practice-questions/), [CS0-004 exam objectives](https://assets.ctfassets.net/82ripq7fjls2/7Jv57l5txHwf8jLAOsJLJy/fbd613435dca8013df644cc765d8f212/CompTIA_CySA__CS0-004_Exam_Objectives_2.0.pdf), [CyberJobs.cc certification demand](https://cyberjobs.cc/cybersecurity-certifications), [CySA+ V3 page](https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v3/) |
| 2026-12-26 | SSCP row re-checked: outline effective 2025-10-01 and its seven domains confirmed, no outline change announced; the outline page shows the format and weights in examination tables that load in the browser (not in the page text read here), matching the CAT format (100-125 items, 2 hours) and weights in the row; the SSCP page shows no holder count; DoDM 8140.03 approval still listed; no free practice quiz or knowledge check linked, so calibration stays at 3; demand stays at 2 (72 of 6,238 postings on CyberJobs.cc, recorded in the 2026-12-25 entry); scores and total unchanged, rank 9 to 10 (CGRC now has the older Checked date) | ISC2 [outline page](https://www.isc2.org/certifications/sscp/sscp-certification-exam-outline), [SSCP page](https://www.isc2.org/certifications/sscp), [CyberJobs.cc certification demand](https://cyberjobs.cc/cybersecurity-certifications) |
| 2026-12-27 | CGRC row re-checked: outline effective 2024-06-15 and its seven domains confirmed, no outline change announced; weights, item count, duration and pass mark still not readable from the page text, so they rest on the 2026-11-01 check; no new holder figure since 5,000 (2026-01-14), so demand stays at 2 (50 of 6,238 postings on CyberJobs.cc, recorded in the 2026-12-25 entry) and calibration at 3; scores and total unchanged, rank 9 to 10 (SSCP now has the older Checked date) | ISC2 [outline page](https://www.isc2.org/certifications/cgrc/cgrc-certification-exam-outline), [5,000 holders post](https://www.isc2.org/insights/2026/01/isc2-cgrc-credential-surpasses-5000-global-members) |
| 2026-12-28 | CISM row re-checked: 150 questions and weights 18/20/33/29% confirmed on the outline page, no outline change announced, "more than 107,000" holders unchanged; free 10-question practice quiz still live at exam difficulty, results after a form; scores, total and rank unchanged | ISACA [CISM outline](https://www.isaca.org/credentialing/cism/cism-exam-content-outline), [CISM practice quiz](https://www.isaca.org/credentialing/cism/cism-practice-quiz) |
| 2026-12-28 | Owner rule: exams already live leave the queue. CISM removed (live since 2026-12-23) and its notes dropped (history stays in this table); ranks 2-10 move up one; CSSLP added at rank 10 as a *to verify* row (eight domains and the 2023-09-15 outline confirmed on the outline page; format, weights and scores still to verify) | ISC2 [CSSLP outline page](https://www.isc2.org/certifications/csslp/csslp-certification-exam-outline) |
| 2026-12-29 | CSSLP row verified: outline effective 2023-09-15 and its eight domains confirmed on the outline page, no outline change announced; format and weights from the outline page's examination tables and its linked official outline PDF (125 items, multiple choice and advanced item types, 3 hours, 700/1000, weights 12/11/13/15/14/14/11/10%; adaptive or linear delivery not stated), *to verify* dropped; fit stays at 5, as for SSCP and CGRC; DoDM 8140.03 approval and a quiz and flash cards (flash cards behind a sign-up form) linked, quiz not read, calibration stays at 3; standard U.S. price $599, pay stays at 4; ISC2 2024 Annual Report gives 3,687 CSSLP certifications for 2024 (page 10), demand stays at 2; scores and total (20) unchanged, rank unchanged (10th, newest Checked date among the 20-point ties) | ISC2 [CSSLP outline page](https://www.isc2.org/certifications/csslp/csslp-certification-exam-outline), [CSSLP outline PDF](https://edge.sitecorecloud.io/internationf173-xmc4e73-prodbc0f-9660/media/Project/ISC2/Main/Media/documents/exam-outlines/CSSLP-Exam-Outline-November-2023-English.pdf), [CSSLP page](https://www.isc2.org/certifications/csslp), [exam pricing](https://www.isc2.org/register-for-exam/isc2-exam-pricing), [2024 Annual Report](https://edge.sitecorecloud.io/internationf173-xmc4e73-prodbc0f-9660/media/Project/ISC2/Main/Media/documents/annual-report/CORP-ISC2-Annual-Report-2024.pdf) |
| 2026-12-30 | CISA row re-checked (oldest Checked date): 150 questions and weights 18/18/12/26/26% confirmed on the outline page, no outline change announced, "more than 200,000" holders unchanged; free practice quiz still live at exam difficulty, results after a form; scores, total and rank unchanged | ISACA [CISA outline](https://www.isaca.org/credentialing/cisa/cisa-exam-content-outline), [CISA practice quiz](https://www.isaca.org/credentialing/cisa/cisa-practice-quiz) |
| 2026-12-31 | CRISC row re-checked (oldest Checked date): 150 questions and weights 26/22/32/20% confirmed on the outline page, no outline change announced; the CRISC page shows a "33K+" holders graphic, against more than 46,000 certified since 2010 recorded earlier, so demand stays at 3; free 10-question practice quiz still live at exam difficulty, results after a form; scores, total and rank unchanged | ISACA [CRISC outline](https://www.isaca.org/credentialing/crisc/crisc-exam-content-outline), [practice quiz](https://www.isaca.org/credentialing/crisc/crisc-practice-quiz), [CRISC page](https://www.isaca.org/credentialing/crisc) |
| 2027-01-01 | CCSP row re-checked (oldest Checked date): outline dated 2026-08-01, CAT delivery, 100-150 items in 3 hours, 700/1000, multiple choice and advanced item types, and weights 17/20/17/16/17/13% confirmed on the outline page; no outline change announced; DoDM 8140.03 approval still listed; no holder count or quiz in the page text, so demand stays at 4 and calibration at 3; scores, total and rank unchanged | ISC2 [outline page](https://www.isc2.org/certifications/ccsp/ccsp-certification-exam-outline), [CCSP page](https://www.isc2.org/certifications/ccsp) |
| 2027-01-02 | Security+ row re-checked (oldest Checked date): SY0-801 launched 2026-11-17, up to 90 multiple-choice and performance-based items in 90 minutes, 750/900, and weights 16/24/19/27/14% confirmed on the V8 page; V7 retirement dates unchanged; CompTIA now publishes 17 free V8 practice questions with an answer key, so calibration moves 3 to 4 (total 23 to 24), rank unchanged | CompTIA [Security+ V8 page](https://www.comptia.org/en-us/certifications/security/v8/), [V8 practice questions](https://www.comptia.org/en-us/certifications/security/v8/practice-questions/), [V7 page](https://www.comptia.org/en-us/certifications/security/v7/) |
