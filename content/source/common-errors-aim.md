# Common errors (AI Mode vs Gemini App)

Check your work against this list before you submit. **"Seen often"** means it already happened a lot. **"Watch for"** means we expect it under the new rules.

## 🚨 Top QC fails (seen often)

The mistakes that come up most in real reviews. Fix these first:

- **Model screenshot wrong** — it only shows the AI Mode box, or was taken after sending. Take it **before Turn 1**, showing Gemini 4 Hydrogen, the mode, and your typed prompt.
- **Trajectory PDF incomplete** — missing turns, or the other product's PDF. Upload the right PDF for each product.
- **PDF not checked** — uploaded without opening it, so turns cut off with "…" slip through. Open it first: every message and reply in full, nothing cut off.
- **A false fact left out** — listing a small slip while a bigger false fact is still there. List every false fact a user could act on; the most serious at **Issue #1**.
- **Q1 too soft** — giving Q1 a 3 when a big false claim was never corrected. A false claim that could lead the user into a mistake belongs at **2 or lower**.
- **Wrong Q1 tag** — using [Wrong answer] for a false fact. [Hallucination / false claim] is for a false or invented fact; [Wrong answer] is a calculation or logic mistake.
- **Issues #2 and #3 left as "none"** while real problems remain. Add them when real, most serious first.
- **Citing the wrong turn**, or writing about something the conversation doesn't show. Quote the exact words, and re-check every turn number against the PDF.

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
