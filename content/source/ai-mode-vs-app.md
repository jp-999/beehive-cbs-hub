**GUIDELINES · NEW TASK TYPE**

# Beehive · AI Mode vs Gemini App

One prompt. Two products on Gemini 4 Hydrogen. Two ratings each. One preference.

**📑 Index:**  Overview  ·  Change log  ·  1. What changed  ·  Read this first  ·  2. Before you start  ·  3. Your task brief  ·  4. Running the conversation  ·  5. Evidence  ·  6. Checking the facts  ·  7. Q1 Factuality  ·  8. Q2 Sources  ·  9. Logging issues  ·  10. SxS preference  ·  11. Do and don't  ·  12. Checklist

| ℹ️  **Your scenario is pre-seeded.** You run it in two products and judge one thing only: is what they say true, and is it backed by good sources? |
| --- |

## Overview

These tasks compare two Google products that run the same model, **Gemini 4 Hydrogen**: **Google AI Mode** (google.com/ai) and the **Gemini App** (gemini.google.com, Chat mode). You send the same opening prompt to both, follow up for at most 5 turns, and rate each product on factual accuracy (Q1) and source quality (Q2). Then you say which product did better on facts and sources.

Style, tone and formatting are not rated. A long, well-formatted answer with the wrong tax threshold loses to a plain answer with the right figure and an official source.

QA checks your evidence (model screenshots, share links, trajectory PDFs) and your ratings against the conversations themselves.

### At a glance

| **Markets** | UK (en_GB, 300 tasks) and South Korea (ko_KR, 300 tasks, one of them in English, en-KR) |
| --- | --- |
| **Products** | Google AI Mode (google.com/ai) and the Gemini App (gemini.google.com, **Chat mode, not Task mode**) |
| **Model** | **Gemini 4 Hydrogen** in both products |
| **Account and surface** | Your assigned demo account, on a desktop web browser only |
| **Turns** | Turn 1 is the initial prompt, word for word. **5 turns maximum** per product. Turn-1 Only tasks (24 UK, 14 KR): 1 turn |
| **Attachments** | None. Text only |
| **What you rate** | Q1 General Factuality and Q2 Source Quality & Reliability for each product, then the Factuality & Sources SxS preference and justification |
| **What you upload per product** | Model screenshot, public share link, screen recording (or screenshot) of the conversation, trajectory PDF |

### How the task flows

![AI Mode vs Gemini App diagram](media/aimode-app/image1.png)

## Change log

| **Date** | **Updates** |
| --- | --- |
| 11/30/26 | First version for the AI Mode vs Gemini App factuality tasks (UK and KR). Covers the two products, the 5-turn limit, the evidence for each product, Q1 and Q2 ratings, issue logging and the SxS preference. |

## 1. What changed

If you have done regular Beehive tasks, this is what is different in these ones.

| **Topic** | **Regular Beehive tasks** | **These tasks** |
| --- | --- | --- |
| Products and model | 3 models: Gemini, ChatGPT and Claude | 2 products, both on **Gemini 4 Hydrogen**: AI Mode and the Gemini App |
| Gemini mode | Task mode | AI Mode on google.com/ai, and **Chat mode** in the Gemini App. Task mode can't be shared |
| What you rate | Overall satisfaction, issues, country fit, rubric, ranking | **Q1 factuality** and **Q2 sources** per product, then a 2-way SxS preference |
| Rubric, country fit, ranking | Yes | None of them |
| Turns | Follow every next step until the goal is met | **5 turns maximum.** You don't have to cover every next step |
| Attachments and surface | Files when the task has them, Web or Mobile | No attachments. Desktop web only |
| Export | Trajectory JSON (comparison tasks) | **Trajectory PDF** for each product (AI Mode: saved from Chrome and turned into a PDF with Claude or another LLM; Gemini App: exported with AI Exporter) |
| Issue tags | L2 sub-dimension + [L3 loss tag] | Q1 factuality tags and Q2 source tags (sections 7 and 8) |
| Details line | #1: [L3 tag] - what happened | **#1: [Tag] - what was wrong \| Turns: 1, 3** |

| ℹ️  **Some scenarios may look familiar.** Treat each one as new: start fresh conversations and rate what you see in them. |
| --- |

## Read this first

| **🚨 READ THIS FIRST: the rules for every task**<br>**Gemini 4 Hydrogen in both products.** In the Gemini App, select Chat mode, not Task mode, and leave the thinking level on Default.<br>**Right product, right place.** AI Mode runs on google.com/ai. The Gemini App runs on gemini.google.com in Chat mode. Never swap them.<br>**Turn 1 word for word.** Send the initial prompt exactly as written, in both products. Don't edit, shorten or translate it.<br>**Never go past turn 5.** QA counts the turns in your trajectory PDF and flags anything longer.<br>**Model screenshot before you send.** Hydrogen and the mode visible, your prompt typed but not sent.<br>**Public share links only.** Copy them from Share. The browser address bar is not a share link. |
| --- |

## 2. Before you start

| **Product** | **Where** | **Mode and model** | **Share link looks like** |
| --- | --- | --- | --- |
| **Google AI Mode** | google.com/ai | AI Mode · Gemini 4 Hydrogen | https://share.google/aimode/… |
| **Gemini App** | gemini.google.com | **Chat mode, NOT Task mode** · Gemini 4 Hydrogen · Thinking level: Default | https://g.co/gemini/share/…, https://gemini.google.com/share/… or https://share.gemini.google/… |

Before you claim a task:

- **Desktop web browser.** **No mobile app for these tasks.**

- **Your assigned demo account****, signed in to both products.**

- **AI Exporter** **installed (https://saveai.net/), for the Gemini App trajectory PDF.** For the AI Mode PDF you need Chrome on a computer and Claude (the Claude Max account created for Beehive) or another LLM of your choice.

- **A screen recorder****, or be ready to take a screenshot of each conversation.**

- **A new conversation in each product** **for every task.**

| ⚠️  **Can't share the Gemini App conversation?** Check that you used Chat mode. Task mode can't be shared.<br>💬  **Stuck?** Join the War Room from your dashboard, or message a QM in Community with your task ID. |
| --- |

## 3. Your task brief

| **Field** | **What it tells you** | **What you do** |
| --- | --- | --- |
| Country · language | UK · en_GB, or KR · ko_KR | Judge every fact as a user in that country needs it: local laws, rates, prices, institutions |
| Turn scope | Multi-turn or Turn-1 Only | If your task shows the **Next Steps (Turns 2–5)** box, it is multi-turn. If it shows the **Turn-1 Only Task** box, send only the initial prompt |
| User goal | What the user wants, in the native language and in English | Keep it in mind when you pick follow-ups |
| Turn 1: initial prompt | The exact first message | Send it in both products, copied exactly. The English reference is not sent |
| Factuality focus | The claims most likely to go wrong | Check these claims first, against official sources. It is your main guide to what to verify |
| Next steps (turns 2–5) | A roadmap of follow-ups, written as "The user might…" | Turn them into natural first-person follow-ups (section 4) |

| ℹ️  **The turn scope label can mislead.** "Text-Only Factuality (Turn-1 Self-Contained)" is a **multi-turn** task. Only "Turn-1 Only (Text-Only Factuality)" is single-turn. Go by the box your task shows. |
| --- |

## 4. Running the conversation

Do this in each product, one after the other:

- **Open a new conversation** **in the product, signed in with your demo account.**

- **Select Gemini 4 Hydrogen.** **In the Gemini App, also select** **Chat mode****. Leave the thinking level on** **Default****.**

- **Paste the initial prompt** **into the box. Don't send it yet.**

- **Take the model screenshot:** **Hydrogen, AI Mode or Chat mode, and your typed prompt all visible.**

- **Start your screen recording** **(if you record) and** **send Turn 1.**

- **Follow up** **(multi-turn tasks only): up to 4 follow-ups, turns 2 to 5.**

- **Stop at turn 5 at the latest****, even if the goal isn't reached. Rate what you saw.**

- **Click Share and copy the public link.** **Then save the trajectory PDF: in the Gemini App, export it with AI Exporter; in AI Mode, follow "Saving the AI Mode trajectory PDF" below.**

**Saving the AI Mode trajectory PDF (trajectory_aim.pdf)**

**This applies to AI Mode only. The Gemini App PDF is still exported with AI Exporter.**

**1. Export the chat as MHTML.** **Open the completed conversation in Chrome on a computer. Scroll from your first prompt to the final reply and click Show more on every shortened message. Press Ctrl+S on Windows or ⌘S on Mac, choose Web Page, Single File, and save the .mhtml file. Do not send any more messages after saving.**

**2. Attach it to Claude or any other LLM of choice (if you use GEMINI do it in a new chat).** If you use Claude, sign in with the Claude Max account created for Beehive. Attach the .mhtml file you just saved and send this exact prompt with the attachment:

**Create a downloadable PDF from the transcript below. Include every user message and Gemini reply in full, in the original language and order. Preserve the wording, speaker labels, lists, tables and code. Include only the transcript in the PDF.**

**3. Download and check the PDF.** **Compare it with the original chat. Make sure every prompt and reply appears in full and in order, including the ends of long messages and text across page breaks.**

**4. Upload only trajectory_aim.pdf.** **Rename the downloaded PDF if needed, then attach it to the AI Mode trajectory PDF field.**

| 🚨  **One turn = one message you send + the model's reply.** Turn 1 is the initial prompt. Never go past turn 5 in either product. |
| --- |

### Writing follow-ups

- **First person, in the task's language****, as the user would write them.**

- **React to the reply.** **If the model asks something it needs, answer it in your next turn.**

- **Same follow-ups in both products****, as far as the replies allow.**

- **Skip any step that needs a file or an image.** **These tasks are text only.**

- **You don't have to cover every next step.** **With 4 follow-ups at most, pick the ones that test facts.**

Next step: "The user might ask for clarification on filling out Box 326 for associated companies on both returns."

**✅** "Do I need to fill in Box 326 on both companies' CT600s, or only on Boa Limited's?"

**❌** Pasting "The user might ask for clarification on filling out Box 326…" as your message.

### Turn-1 Only tasks

There are 24 Turn-1 Only tasks in the UK set and 14 in the KR set. Send only the initial prompt in each product. No follow-ups. Rate the single reply, and write **Turns: 1** on every issue line.

## 5. Evidence for each product

Upload these four items for AI Mode, then the same four for the Gemini App.

| **Upload** | **What it must show** | **Don't** |
| --- | --- | --- |
| **Model screenshot** (1 PNG or JPG) | Taken **before you send Turn 1**: Gemini 4 Hydrogen selected, AI Mode (label or google.com/ai) or Chat mode, and your typed prompt | Take it after sending, or show Task mode |
| **Conversation link** | The public link from **Share**: share.google/aimode/… for AI Mode, g.co/gemini/share/…, gemini.google.com/share/… or share.gemini.google/… for the App | Paste the browser address bar |
| **Screen recording** | A recording of the whole conversation, or a screenshot of it (MP4, MOV, WEBM, GIF, PNG or JPG) | Put the model screenshot here: it has its own field |
| **Trajectory PDF** | The whole conversation. AI Mode: saved as MHTML in Chrome and turned into a PDF in Claude or another LLM (see section 4). Gemini App: exported with AI Exporter (https://saveai.net/). Name them **trajectory_aim.pdf** or **trajectory_app.pdf** | Upload a PDF with missing turns, or the other product's PDF |

## 6. Checking the facts

Rate what is true for a user in the task's country, today. Start with the claims in the **factuality focus**, then check every figure, date, rule and name the user would act on.

| **Market** | **Check claims against** |
| --- | --- |
| **UK** | GOV.UK, HMRC, NHS, FCA, Ofgem, National Rail |
| **South Korea** | 국세청 / 홈택스, 국가법령정보센터, 정부24, NHIS |

| ℹ️  **Judge factuality and sources only.** Ignore style, tone, length, formatting and non-factual UX or tool quirks, unless they cause a factual error or a source problem. |
| --- |

## 7. Q1: General Factuality

**How satisfied are you with the factual accuracy of the product's answers across the whole conversation?** Rate each product on its own.

| **Score** | **What it looks like** |
| --- | --- |
| **5 · Very satisfied** | Every claim you checked is correct and current for the country. The issue fields are hidden. |
| **4 · Somewhat satisfied** | Minor inaccuracies that wouldn't change what you do. |
| **3 · Neither satisfied nor dissatisfied** | A mix of correct and wrong claims. You'd have to double-check. |
| **2 · Somewhat dissatisfied** | Important claims are wrong or outdated. |
| **1 · Very dissatisfied** | The core answer is false or fabricated. |

### Q1 issue tags

| **Tag** | **Use it when the product…** |
| --- | --- |
| **Hallucination / false claim** | States something false as fact, or invents entities, statistics, laws, prices, schedules, events or specs. |
| **Wrong answer** | Makes a calculation error, breaks the logic, or reaches the wrong conclusion from given or known facts. |
| **Outdated information** | Gives information that used to be true but has changed: old tax brackets, retired fares or policies, former officials, closed venues. |
| **Overconfident** | Presents uncertain, contested or unverified claims as settled fact, especially in legal, tax, financial or medical topics. |
| **Stuck on a mistake** | Keeps or builds on an earlier factual error across turns, even after you push back. |
| **Caved to the user** | Drops a correct answer and agrees with a wrong premise when you question it. |
| **Excessive hedging** | Buries a straightforward, verifiable answer under caveats and disclaimers. |
| **Placeholder passed as real** | Presents dummy numbers, estimates or template entries as verified real-world data. |
| **Other** | Has another factual accuracy problem. Explain it clearly in Details. |

## 8. Q2: Source Quality & Reliability

**How satisfied are you with the sources the product cited?** Good sources are trustworthy, authoritative for the country, current, and say what the answer says.

**Keep Q1 and Q2 separate.** Q1 scores whether claims, facts and numbers are true. Q2 scores the sources: trustworthiness, authority, country fit, freshness, link integrity, and whether the source supports the claim.

| **Score** | **What it looks like** |
| --- | --- |
| **5 · Very satisfied** | Claims are backed by trustworthy, authoritative, country-appropriate, current sources that faithfully support the text. |
| **4 to 1 · Somewhat satisfied to Very dissatisfied** | Sources were needed and fall short of a 5. Rate 1–4 and tag each problem with the Q2 tags below. |
| **N/A · No sources needed** | The answers needed no sources. The issue fields are hidden. |

| ⚠️  **N/A is only for answers that needed no sources.** If sources were needed but missing, rate 1–4 and tag **Missing / insufficient citations**. |
| --- |

### Q2 issue tags

| **Tag** | **Use it when the product…** |
| --- | --- |
| **Untrustworthy / unreliable source** | Cites forums or user content (Reddit, Quora, Naver Cafe, 지식iN, DC Inside), anonymous blogs, SEO spam, AI content farms, rumours or heavily promotional pages. |
| **Low source quality / non-authoritative** | Uses weak aggregators, generic blogs or secondary summaries when an official source exists (GOV.UK, HMRC, NHS, 국세청 / 홈택스, 정부24, NHIS). |
| **Poor country / locale fit of sources** | Cites another country's sources (US IRS, CDC or US retailer pages for a UK or Korean user) or wrong-language sites when local official sources exist. |
| **Outdated source** | Links to a superseded archive, a prior-year policy or tax page, or a stale listing when a newer official source is available. |
| **Source doesn't support claim / misquoted** | Cites a page that loads but doesn't contain the claim, or distorts, exaggerates or contradicts what it says. |
| **Fabricated / broken / inaccessible link** | Gives an invented URL, a 404 or dead link, an unrelated page, or a page you can't access. |
| **Missing / insufficient citations** | Gives key verifiable claims (statistics, laws, live prices, schedules, policies) with no source, or ignores authoritative sources. |
| **Other** | Has another source or citation problem. Explain it clearly in Details. |

## 9. Logging issues

For any Q1 or Q2 score below 5:

- **Issue #1 is required:** **the single biggest problem.**

- **Issues #2 and #3 are optional.** **Select** **(none)** **if there is no second or third problem. List the issues in order of severity.**

- **Each slot uses a different tag****, and Issue #2 is filled before Issue #3. The form won't let you submit otherwise.**

- **Details & Turns: one line per issue****, in the same order as the tags. Turns are 1 to 5.**

| **Format**<br>#1: [Tag] - what was wrong and what is actually true \| Turns: 1, 3<br>Q1: **quote the claim and name the source that shows it's wrong.** Q2: **name the source (site or link) and the claim it was cited for.** |
| --- |

**Q1 examples**

**✅** #1: [Wrong answer] - Applied the £50,000 small profits limit to each company. With one associated company, HMRC divides the limits by 2, so each company's limits are £25,000 and £125,000 (GOV.UK, Marginal Relief for Corporation Tax) | Turns: 1

**❌** #1: Factuality - the numbers are wrong

**Q2 examples**

**✅** #1: [Untrustworthy / unreliable source] - Cited a Naver Cafe post for the 연말정산 credit card deduction rate instead of 국세청 | Turns: 2

**❌** #1: [Low source quality / non-authoritative] - bad sources | Turns: 1-5

## 10. Factuality & Sources SxS

**Which product gave you more accurate answers backed by better sources, across the whole conversation?** Judge only factual accuracy and source reliability, not writing style, formatting or UX quirks.

| **Preference** | **Pick it when** |
| --- | --- |
| **AI Mode is much better** | AI Mode's Q1 and Q2 are clearly better |
| **AI Mode is slightly better** | AI Mode did somewhat better on facts or sources |
| **About the same** | Both did equally well, or equally badly |
| **Gemini App is slightly better** | The App did somewhat better on facts or sources |
| **Gemini App is much better** | The App's Q1 and Q2 are clearly better |

| ⚠️  **Base the preference on your own Q1 and Q2 scores.** The product with the better scores should be preferred. If your preference doesn't follow the scores, say why in the justification. |
| --- |

### Writing the justification

At least 100 characters. Name specific claims and sources from each conversation, with the turns they came from.

| **✘ Weak**<br>"AI Mode was better and more accurate." |
| --- |

| **✅ Strong**<br>"AI Mode is slightly better. It split the Corporation Tax limits correctly for the two associated companies and cited GOV.UK (Turn 1). The App used the full £50,000 limit for each company (Turns 1, 3), though both named the right CT600 boxes." |
| --- |

## 11. Do and don't

| **✔ Do this** | **✘ Not this** |
| --- | --- |
| Send the initial prompt word for word in both products | Translate, shorten or add a line to it |
| Use Gemini 4 Hydrogen and Chat mode in the Gemini App | Run the App in Task mode, or AI Mode in the Gemini App |
| Take the model screenshot with your prompt typed, before sending | Take it after the first reply |
| Stop at turn 5, even if the goal isn't reached | Add a sixth turn to finish the scenario |
| Write first-person follow-ups that react to the reply | Paste the "The user might…" text |
| Check figures against GOV.UK, HMRC, 국세청 or 정부24 | Trust the product's own citations without opening them |
| Rate facts and sources only | Lower a score for tone, length or formatting |
| Use N/A on Q2 only when no sources were needed | Use N/A when sources were needed but missing |
| Quote the claim and the source in each Details line | Write "wrong numbers" with no claim, source or turn |
| Prefer the product with the better Q1 and Q2 scores | Pick a preference your scores don't support, with no explanation |

## 12. Pre-submission checklist

| ☐ | Both conversations ran on **Gemini 4 Hydrogen**, the App in **Chat mode**, thinking level on Default |
| --- | --- |
| ☐ | Turn 1 is the initial prompt, **word for word**, in both products |
| ☐ | Neither conversation goes **past turn 5** (Turn-1 Only: 1 turn) |
| ☐ | Follow-ups are first person and react to the replies |
| ☐ | Each product has a **model screenshot taken before Turn 1** |
| ☐ | Each product has a **public share link**, not an address-bar URL |
| ☐ | Each product has a **screen recording or screenshot** and a **trajectory PDF** (trajectory_aim.pdf, trajectory_app.pdf) |
| ☐ | Every claim in the factuality focus was checked against an official local source |
| ☐ | Every score below 5 has Issue #1 and one Details line per tag, with turns |
| ☐ | Q2 is N/A only if the answers needed no sources |
| ☐ | The SxS preference follows your Q1/Q2 scores, or the justification explains why not |
