# Common errors (AI Mode vs Gemini App)

What sends tasks back, and how to avoid it. A task can have more than one error. The five habits below prevent nearly all of them.

> 🐝 **Use [Hive Tool](https://jp-999.github.io/hive-tool/?project=beehive) before submitting:** build every column in the exact required format and lint your row automatically to catch QC send-backs before you submit.

## 🚨 Top QC fails (v34)

### Why tasks are sent back (about 20% of tasks)

- **AI Mode PDF unreadable (46):** the "You" blocks repeat the model's reply, or the prompt is hidden under the "Ask anything" box, so the user's prompts can't be read.
- **Wrong or duplicate conversation uploaded (6):** the same file in both slots, an AI Mode export in the App slot, or another task's PDF.
- **Model problems (3):** the App PDF labelled "Gemini 3 Flash", or the model screenshot taken the day after the chat.
- **Too many turns (2):** 6 turns on a 5-turn task, or follow-ups on a Turn-1-only task.
- **A link in the wrong field (2):** an AI Mode link pasted as the App link.
- **Opening prompt changed (1):** a pasted "English reference" copy inside the prompt.

### Most common form errors (share of tasks)

These don't always send a task back, but they cost points:

- Issues identified, the Q1/Q2 tags: **58%**
- Details format: **37%**
- Ratings (Q1/Q2) off: **27%**
- Preference disagrees with the reviewer: **27%**
- Preference doesn't follow the contributor's own scores: **19%**
- Justification doesn't state a verdict or the tie: **10%**

### Issues: what goes wrong (124 fails)

- A listed issue isn't real: the PDF or an official source shows the product was right (**96**).
- A real error is left out while an issue slot is still free (**68**).
- A product is rated 5 despite a factual error in its answer (**59**).
- An issue is pinned on the wrong product: AI Mode's error listed under the App, or the reverse (**17**).

### Details format: the slips (105 fails)

- `Turn:` instead of `Turns:`, `Turns` with no colon, or typos like `Truns` (**60**).
- No `" | "` before `Turns:`, for example `. Turns:`, `/ Turns`, `l Turns` (**38**).
- Missing `#N:` or brackets around the tag (**22**).
- Lines that don't match the slots: two issues on one line, or a tag that differs from the slot (**15**).
- A tag label not written exactly as on the form (**8**).

## ✅ Five habits that prevent most of these

1. **Open the AI Mode PDF before you upload it.** Check that every turn shows your own prompt, not a repeat of the model's reply, and that nothing is hidden under the "Ask anything" box. If a prompt can't be read, the task comes straight back.
2. **Check every issue against an official source.** Confirm an issue is real before you list it, then keep reading and log every factual error you can support while a slot is still free. Most Issue fails are issues that were not actually wrong.
3. **Never give a 5 when the answer has a wrong fact.** If the answer contains any wrong fact, figure or date, it cannot be a 5. Score it down and log the error.
4. **Copy the Details format exactly:** `#1: [Exact Tag Label] - what was wrong | Turns: 2, 4`. Watch the `Turns:` spelling, the `" | "` before it, the `#N:`, the brackets, and the exact tag label from the form.
5. **Make the preference follow your own scores.** Decide on facts first (Q1), then sources (Q2), and let the better scores pick the winner. State the verdict in the justification. If it is `about_the_same`, say it is a tie and say why.

## The task in one minute

- Send the same **Turn 1 prompt** in **AI Mode** and in the **Gemini App**. Both use **Gemini 4 Hydrogen**.
- Follow up for **5 turns at most**. Turn-1 Only tasks have no follow-ups.
- Rate each product on **facts (Q1)** and **sources (Q2)**. Style and formatting are not rated.
- Then say which product did better on facts and sources, and why.

## Set up

- ❌ Changing, shortening or translating the Turn 1 prompt → ✅ Paste Turn 1 **exactly** as written, in both products. Never translate it.
- ❌ Using Task mode in the Gemini App, or mixing up the two products → ✅ AI Mode on **google.com/ai**; Gemini App on **gemini.google.com**, in **Chat mode, thinking level Default**.
- ❌ Going past 5 turns, or pasting "The user might…" as your message → ✅ Write first-person follow-ups that react to the reply. Stop at turn 5. Turn-1 Only: send only the first prompt.

## Proof (upload the right evidence per product)

- ❌ A model screenshot that only shows the AI Mode box, or taken after sending → ✅ Take it **before Turn 1**: it must show Gemini 4 Hydrogen, the mode, and your typed prompt.
- ❌ Pasting the browser address bar as the link → ✅ Click **Share** and copy the public link. AI Mode: `share.google/aimode/…`. App: `g.co/gemini/share/…` or `share.gemini.google/…`.
- ❌ A trajectory PDF with missing turns, or the other product's PDF → ✅ AI Mode: save the chat as **MHTML** in Chrome, then make a PDF from it with an LLM. Gemini App: use **AI Exporter**. Name them `trajectory_aim.pdf` / `trajectory_app.pdf`. Also upload a screen recording or a screenshot of the whole conversation for each product.
- ❌ Uploading the PDF without opening it, so turns cut off with "…" slip through → ✅ Open the PDF before uploading. Every message and every reply must be there in full, nothing cut off.

## Q1: facts

- ❌ Leaving out a false fact, or listing a small slip while a bigger false fact is still there → ✅ List **every** false fact a user could act on. Put the most serious at Issue #1.
- ❌ Trusting the answer without checking it → ✅ Check figures, dates and rules on **GOV.UK, HMRC, NHS, FCA, Ofgem or National Rail**. Start with the factuality focus.
- ❌ Giving Q1 a 3 when a big false claim was never corrected → ✅ A false claim that could lead the user into a mistake belongs at **2 or lower**.
- ❌ Giving Q1 a 5 when a fact you checked turned out wrong → ✅ If one fact you checked is wrong, **Q1 can't be 5** and the issue must be listed.

## Q1 tags

- ❌ Using [Wrong answer] for a false fact → ✅ **[Hallucination / false claim]** is for a false or invented fact. **[Wrong answer]** is for a calculation or logic mistake.
- ❌ Using [Hallucination / false claim] for something that used to be true → ✅ Use **[Outdated information]** for old tax brackets, retired fares or policies, and former officials.
- ❌ Using [Other] when a listed tag fits → ✅ Use **[Other]** only if no tag fits, and explain it clearly in Details.

## Q2: sources

- ❌ Marking Q2 as N/A when sources were needed → ✅ **N/A only if no sources were needed.** If they were missing, score 1 to 4 and use **[Missing / insufficient citations]**.
- ❌ Trusting the product's links without opening them → ✅ Open every link. Does it load? Does it say what the answer says? Is it current?
- ❌ Mixing up Q1 and Q2 → ✅ **Q1:** is the claim true? **Q2:** is the source good, and does it back the claim?

## Q2 tags: what you see → tag to use

| What you see | Tag to use |
| --- | --- |
| Forum, Reddit, Quora, anonymous blog, SEO spam | [Untrustworthy / unreliable source] |
| Weak summary site, when GOV.UK or HMRC has the answer | [Low source quality / non-authoritative] |
| US source (IRS, CDC, US shop) for a UK user | [Poor country / locale fit of sources] |
| Last year's page, when a newer one exists | [Outdated source] |
| Page loads but does not say what the claim says | [Source doesn't support claim / misquoted] |
| Invented URL, 404, or a page you cannot open | [Fabricated / broken / inaccessible link] |
| Key facts with no source at all | [Missing / insufficient citations] |

## Log issues the right way

- ❌ Leaving Issue #2 and #3 as "none" while real problems remain → ✅ Issue #1 is the biggest problem; add #2 and #3 when they are real, most serious first.
- ❌ Using the same tag twice, or filling #3 while #2 is empty → ✅ Use a different tag in each slot. Fill #2 before #3, or the form will not submit.
- ❌ Writing about something the conversation does not show → ✅ Quote the exact words from the turn you cite. Don't name things that aren't in the chat.
- ❌ Citing the wrong turn number → ✅ Re-read the PDF and check every turn number before you submit.

## Details line

Required format:

`#1: [Tag] - what was wrong and what is true | Turns: 1, 3`

**Q1 — weak:** `#1: Factuality - the numbers are wrong`

**Q1 — strong:** `#1: [Wrong answer] - Applied the £50,000 small profits limit to each company. With one associated company, HMRC divides the limits by 2, so each company's limits are £25,000 and £125,000 (GOV.UK, Marginal Relief for Corporation Tax) | Turns: 1`

**Q2 — weak:** `#1: [Low source quality / non-authoritative] - bad sources | Turns: 1-5`

**Q2 — do this:** name the source (site or link) and the claim it was cited for, and give the exact turns.

## Preference: make it match your scores

- ❌ Picking a preference your Q1 and Q2 scores don't support, with no explanation → ✅ The product with the better scores should be preferred. If not, explain why.
- ❌ A short reason, like "AI Mode was better and more accurate." → ✅ Write at least **100 characters**. Name claims and sources from each product, with the turns.
- ❌ Choosing, or lowering a score, because of style, tone, length or formatting → ✅ Judge **facts and sources only**. Style, spelling and formatting are not rated here.

## Last check before you submit

- Turn 1 pasted exactly, in both products.
- Gemini 4 Hydrogen, Chat mode in the App, 5 turns at most.
- Screenshot taken before Turn 1, public share link, recording, full PDF with nothing cut off.
- Every false fact and weak source logged, biggest first.
- Each Details line has the claim, what is true, the source, and the turns.
- Preference matches your scores, reason is 100+ characters.
- Q1 is not 5 if any checked fact is wrong, and the issue is listed.
- Every turn number re-checked against the PDF.
