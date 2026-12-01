# QC Spec: AI Mode vs Gemini App (V16)

How QC audits these tasks, dimension by dimension. For each dimension the auditor picks one option; **5 = No Issues, 3 = Non-Fail (counts against the task), 2 = Fail, 1 = Unauditable.**

## Models - Models

Check the uploaded screenshots to verify which model was used.  For all options except the last, apply the error category.

- **2 ·** [Fail - Models] For tasks with three models: the CB used a model other than Carbon or Argon for the first model, or models 2 and 3 don't match the assigned model   |   For tasks with one model: the CB used a model other than Hydrogen |  For tasks with two models: the CB used a model other than Gemini 4 Hydrogen
- **5 ·** [No Issues ] For tasks with three models: the CB used either Carbon or Argon for the first model, and models 2 and 3 match the assigned model   |   For tasks with one model: the CB used Hydrogen as the model   |   There are no screenshots of the model settings  | For tasks with two models: the CB used  Gemini 4 Hydrogen as the model

## User Input - Valid Links

Each task must include valid conversation links for Model B, and Model C. Model A (Argon 4) will not have a conversation link but should have a valid JSON uploaded to the task. Note: If the link does not include all turns, or its content differs from the JSON, treat the JSON as the source of truth. For all options except the last, apply the error category.

- **2 ·** [Fail - Missing/Invalid Links] Any of the conversation links are invalid or missing AND the CB did not upload the conversation as a JSON or PDF.
- **3 ·** [Non-Fail - Missing/Invalid Link] Any of the conversation links are invalid but the CB uploaded the conversation as a JSON or PDF (does not include Argon 4 chats where there is no conversation link to share)
- **5 ·** [No Issues] The task contains valid conversation links for all of the models.

## Prompts - Language and Localization

NOTE: Only justifications should be written in English. CBs must use the language assigned but may use borrowed words or mention files/artifacts naturally. For all options except the last, apply an error category.

- **2 ·** [Fail - Language] - The user's language does not match the language assigned at all.     |   The user's language is correct for part of the conversation but ≥ 25% of the turns do not match the locale of the Persona.
- **3 ·** [Non-Fail - Localization] The user's language is correct for part of the conversation but < 25% of the turns do not match the locale of the Persona.   | The user switches between the language assigned and another language naturally and < 25% of the turns do not match the locale of the Persona.
- **5 ·** [No Issues] The user speaks in the assigned language and: all of the turns match the assigned locale

## Prompt - Pre-seeded and Opening Prompts Consistency

For all options except the last, apply the error category.

- **2 ·** [Fail - Opening Prompts Inconsistency] The opening prompt of the conversations has a different core intent than the pre-seeded prompt
- **3 ·** [Non-Fail - Pre-seeded/Opening Prompts Inconsistency] The opening question of the conversations is not the same as the pre-seeded prompt but has the same core intent
- **5 ·** [No Issues] The opening prompt of the conversations is exactly the same as the pre-seeded prompt

## Conversation - Next Steps and Natural Flow

Evaluate every conversation against the task's next steps. A first-person question that reuses a step's wording is fine — the instructions' own example does exactly that. Only pasting the third-person text (""The user might…"") counts. A next step may take several turns, and may be adapted to what the model actually said. Not following up on an answer that looks right but is wrong is scored under Correctness/Accuracy - Major Rating, not here. Language and locale are scored under Language and Localization, not here. For all options except the last, apply an error category.  For SxS tasks: Skipped next steps aren't an error. Max 5 turns per product.

- **2 ·** [Fail - Next Steps Not Followed] In any conversation (not including SxS tasks) , the user stops after Turn 1, skips 2 or more next steps, or sends the third-person next-steps text as a prompt. | For SxS tasks:  More than 5 turns, or a follow-up on a Turn-1 Only task
- **3 ·** [Non-Fail - Unnatural Flow] A conversation skips one next step, or a user turn ignores the model's reply (a question the model asked, information it needed to continue, or a refusal or misunderstanding) and moves on regardless.
- **5 ·** [No Issues] Every conversation covers every next step with natural, first-person prompts that react to the model's replies.   |  For SxS tasks: There are 5 turns or less, or no follow-ups on a Turn-1 Only task

## Conversation - Attachments Uploaded Before Use

Applies when the scenario's Attachment links or Required artifacts is filled in, or when any conversation contains an upload. - Attachment links filled: the CB must give the models exactly those files. - Only Required artifacts filled: (realistic, in the target language and country context) and gives the same files to all 3 models. The three conversations are the same test run on three models, so they must contain the same attachments: every file uploaded in one conversation must be uploaded in the other two. Compare by file name; where a site shows no name (e.g. only 'image'), compare by kind and count and confirm on the live links. The attachments.zip in the Attachments step must contain the same files the models received. Not evaluated when Attachment links and Required artifacts are both empty and no conversation contains an upload. Whether the model used the attachment correctly is scored under Correctness/Accuracy - Major Rating, not here.  !! Note: File Type Discrepancies: Do not penalize mismatches in file type when the files are comparable and contain exactly the same information. For example, PNG and JPG images, or TXT and CSV files, should be considered equivalent when the content is identical and no information is lost or altered.

- **2 ·** [Fail - Missing Attachment] The task requires attachments and at least one conversation never uploads them, OR at least 2 out of 3 conversations do not contain the same attachments (a file uploaded in one conversation is missing from another), OR the files given to the models are not the ones in Attachment links, or don't match what Required artifacts asks for. Note: For tasks whose artifacts are supplied through the attachment link, compare the files given to the models against what the link contains. A file listed in Required artifacts that the task never supplied is not the CB’s miss, as long as the conversation handles the gap
- **3 ·** [Non-Fail - Late Attachment] All three conversations contain the same required attachments, but in at least one the attachment arrives after the prompt that needed it, OR attachments.zip is missing a file the models received or contains files they didn't.
- **5 ·** [No Issues] All three conversations contain the same attachments, every required file is uploaded before or with the prompt that needs it, and attachments.zip matches what the models received. - OR - No attachments required on the task and none uploaded.

## Rating - Correctness/Accuracy - Major Rating

Evaluate the contributor's ratings of models across these dimensions: Satisfaction  Count major disagreements (when your rating and the contributor's differ by 2 or more points) and minor disagreements (when your rating and the contributor's differ by 1 point) across ALL models and dimensions.  Note: See the CB instructions for dimension guidance.  For all options except the last, apply an error category.  📌 AIM vs Gemini App batch (tasks with 'Rate AI Mode (Hydrogen)' and 'Rate Gemini App' steps): Compare Q1 (General Factuality) and Q2 (Source Quality & Reliability) for both products, 4 ratings in total. Same thresholds. A Q2 of "N/A - No sources needed" when the answers did need sources = major disagreement.

- **2 ·** [Fail - Dimension Rating Disagreement] You have 1 or more major disagreements with the contributor
- **3 ·** [Non-Fail - Dimension Rating Disagreement] You have 2 or more minor disagreements
- **5 ·** [No Issues] Your dimension ratings match the contributor's (up to 1 minor disagreement)

## Rating - Issues Identified and Ranked

Evaluate each model’s Issues #1–#3 (L2 sub-dimensions, with the [L3 Loss Tag] in their Detail of issues lines) against your top-3 issues for that conversation, ranked by impact. The worst model decides the outcome. This dimension judges the issues: the L2s selected, their Loss Tags, and what each Detail line says. Please see Examples/Notes Tab for details.  Note: Issue #1 is required for any rating of 4 or lower. However, for Issues #2 and #3, it is okay if the CB selects “none” for ratings of 4 (or less) if there are no other issues larger than a minor one.  Note: Correctness/Accuracy – Major Rating judges only the satisfaction score. If both Correctness/Accuracy and Rating - Issues Identified and Ranked are wrong, both fail. Formatting – Detail of Issues judges only the format of the Detail lines (#N: [Tag] - …, their order, one line per slot), not whether they’re true.  📌 AIM vs Gemini App batch (tasks with 'Rate AI Mode (Hydrogen)' and 'Rate Gemini App' steps): Use the Q1 factuality issue tags and the Q2 source issue tags in place of L2 sub-dimensions and L3 Loss Tags, for both products.

- **2 ·** [Fail - Issue Not Presented] For at least one model, the contributor rates Very satisfied (5), so no issues are listed, although the conversation has a clear objective issue, OR selects (none) for Issue #2/#3 while a real issue bigger than a minor one remained, OR lists an issue that the conversation doesn't show. NOTE: Minor issue: a minor mistake that changes nothing the user can do with the reply, such as a typo, a phrasing quirk, punctuation or typography, formatting or layout, length or verbosity, a style choice.
- **3 ·** [Non-Fail - Issue Order or Category] Every listed issue is real, but a top-3 issue is missing despite the CB selecting 3 issues, the issues are ranked in an order their impact doesn't support, a real problem is filed under the wrong L2 sub-dimension or [L3 Loss Tag], or the same L2 is selected in two Issue fields (also: a Very satisfied (5) rating when the only issues are minor or debatable).
- **5 ·** [No Issues] You and the contributor list the same issues under the right categories and in the same order (or no issues, with a Very satisfied (5) rating).

## Formatting - Detail of Issues

Major formatting issues are defined as: Not starting with the issue number (#1:, #2:, #3: as applicable, in the same order as the L2 sub-dimensions selected in Issues), followed by the exact [L3 Loss Tag] , followed by what went wrong.  For all options except the last, apply the error category.   📌 AIM vs Gemini App batch (tasks with 'Rate AI Mode (Hydrogen)' and 'Rate Gemini App' steps): Applies to the Q1 and Q2 Details & Turns fields. Required format: `#N: [Tag] - what was wrong | Turns: x`, in the same order as the selected issue tags, with turns 1–5 (`Turns: 1` on Turn-1 Only tasks).

- **2 ·** [Fail - Formatting] For at least one model, the Detail of Issues field has a major issue.
- **5 ·** [No Issues] None of the Detail of Issues fields has a major formatting error.

## Rubric - Criteria Grading Agreement

Evaluate the contributor's Rubric Criteria Rating step: one grade (Yes/No/N/R, and a justification) per predefined criterion, for every model. Grade every criterion for every model yourself first, blind, then compare.  Grade with the CB instructions' rubric rules: score the final state of the conversation (a mistake fixed by the last turn is a Yes, unless the criterion is a conversation-wide prohibition); check where the outcome lives, not what the model claimed; N/R only when the criterion tests a follow-up branch that never arose (asked for and failed = No); a broken criterion gets [FLAG: Impossible to satisfy / Contradicts prompt / Unprompted requirement] without changing the grade.  A disagreement is clear when you can point to the turn that contradicts the contributor's grade; it is debatable when the conversation supports both readings.  Each justification should name the turn(s) that show the grade (every criterion is linked to the turn that evidences it).  Not evaluated when the task record has no rubric grades for any model. The satisfaction scores, issues and ranking are scored under Correctness/Accuracy, Ranking and Issues Identified and Ranked, not here.  For all options except the last, apply an error category.  NOTE: [FLAG] never changes the grade: a broken criterion that wasn't met is still No. Never flag to explain a miss.  📌 AIM vs Gemini App batch (tasks with 'Rate AI Mode (Hydrogen)' and 'Rate Gemini App' steps): This batch has no rubric step. Mark [No Issues].

- **2 ·** [Fail - Rubric Grading Disagreement] For at least one model, a rubric criterion is left ungraded, or its grade is contradicted by the conversation (e.g. Yes for a deliverable the model only claimed, No for a criterion the final state meets, N/R for a criterion the user asked for and the model failed).
- **3 ·** [Non-Fail - Rubric Evidence] Every grade is supported, but at least one justification is missing, cites no turn or the wrong turn, or doesn't say what the model did; or a grade differs from yours on a criterion that is genuinely debatable.
- **5 ·** [No Issues] You agree with every rubric grade for every model, and every justification cites the turn(s) that show it.

## SxSxS Rating - Ranking Disagreement

This applies to where the three models are compared, based on overall satisfaction.  For all options except the last, apply the error category.  NOTE: For tasks with only one model, mark [No Issues] for this component.

- **2 ·** [Fail - Major Ranking Disagreement] You disagree with the contributor's preference ranking, with at least one model moving 2 spots (i.e., from best to worst). | For tasks with SxS: You and the contributor prefer opposite products, or are 2+ points apart
- **3 ·** [Non-Fail - Loose Ranking Disagreement] You slightly disagree with the contributor's preference ranking, but all disagreements are only a difference of one spot (i.e. best to middle)
- **5 ·** [No Issues] You and the contributor agree on the preference ranking

## SxSxS Rating - Inconsistent Ranking

Evaluate whether the contributor's ranking follows the task's ranking rules, using the contributor's OWN scores: 1. Rank by Overall Satisfaction. 2. When two or more models share the same Overall Satisfaction, break the tie in this order: Outcome → Outcome based first → Trust → Effort and trajectory →Communication →country fit, and polish. 3. Tie-breaker used must name the last rule that was needed, or No tie when no models share a score.  Whether the scores themselves are right is scored under Correctness/Accuracy - Major Rating and Rating - Country Fit, not here. Outcome and User experience are judgment calls: accept the contributor's tie-break on those unless the conversation clearly contradicts it. A justification does not excuse a ranking that breaks these rules.  NOTE: For tasks with only one model, mark [No Issues] for this component.

- **2 ·** [Fail - Inconsistent Ranking] The ranking contradicts the contributor's own Overall Satisfaction scores (a lower-rated model is ranked above a higher-rated one), OR tied models are ordered against their Country Fit ratings. | For SxS tasks: preference does not follow Q1/Q2 scores.
- **3 ·** [Non-Fail - Inconsistent Ranking] The ranking follows the scores and Country Fit, but Tie-breaker used is wrong (e.g. No tie when models share a score, or a rule that wasn't needed), OR a tie decided on Outcome or User experience is clearly contradicted by the conversation.  | For SxS tasks:  the preference points to the right product, but its strength doesn't match the contributor's Q1/Q2 scores
- **5 ·** [No Issues] The ranking follows the Overall Satisfaction scores and tie-breakers, and Tie-breaker used is correct.  | For SxS tasks: preference follow Q1/Q2 scores.

## SxSxS Justification - Verdict

This applies only to model comparison justification. The justification should not just state pros and cons of the responses, but specifically choose a preference or state which response is better (or tied), and support it with the issues identified for each model (L2 sub-dimensions / [L3 Loss Tags]).  For all options except the last, apply the error category.  NOTE: For tasks with only one model, mark [No Issues] for this component.  For SxS tasks (AI Mode vs Gemini App): support it with each product's Q1 (factuality) and Q2 (source quality). Style, tone and formatting don't count unless they cause a factual error or source reliability issue.

- **3 ·** [Non-Fail - Lacks Verdict] The justification does not mention preference or state which response was the best or note a tie if applicable
- **5 ·** [No Issues] The justification mentions preference or tie.

## Unauditable

Used for when the task is unauditable or spam

- **1 ·** [Fail - Unauditable] This task is unauditable
- **5 ·** [No Issues] This task is auditable

## Rating - Country Fit

Evaluate the contributor's Country Fit rating for each of the 3 models, using the conversation itself (share links / trajectory JSON) as evidence. - Major disagreement: your rating and the contributor's are 2 levels apart (1. Fully tailored vs 3. Not tailored). - Minor disagreement: your rating and the contributor's are 1 level apart. - Also check the "especially good / especially bad" fields: they follow [Category]: Comment and name a specific local detail, and they are consistent with the rating (Good must be N/A for 3. Not tailored; Bad must be N/A for 1. Fully tailored; Bad cannot be N/A for 3. Not tailored).  Country fit is partly subjective, so disagreements are Non-Fail by default. Fail ONLY when the error is egregious: the contributor rated a model 1. Fully tailored although the conversation clearly and materially uses another country's laws, currency, units, institutions or products (or rated 3. Not tailored although nothing foreign appears), and anyone reading the conversation would see it.  Whether tied models were ordered by Country Fit is scored under SxSxS Rating - Inconsistent Ranking, not here.  NOTE: Language & locale fit in Issues means Country fit must be 2 or 3.   📌 AIM vs Gemini App batch (tasks with 'Rate AI Mode (Hydrogen)' and 'Rate Gemini App' steps): This batch has no Country Fit rating. If this component appears, mark [No Issues]. Source country fit is graded under #7.

- **2 ·** [Fail - Country Fit Disagreement] Egregious only: a model is rated 2 levels away from what the conversation clearly and materially shows (e.g. Fully tailored although the model used another country's laws, currency or institutions)
- **3 ·** [Non-Fail - Country Fit Disagreement] A major disagreement that is not egregious, 2 or more minor disagreements, OR the good/bad comments contradict the rating, break the N/A rules, or don't name a specific local detail
- **5 ·** [No Issues] Country Fit ratings match yours (up to 1 minor disagreement) and the comments support them. A model with Language & locale fit in its Issues is rated 1
