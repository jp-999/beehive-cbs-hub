## 🧪 Demo account

> ⚠️ **You can claim a new demo account only after you pass the Beehive screening course.** If you haven't passed it yet, you won't be eligible for a new account.

**We are currently experiencing some issues with demo accounts and virtual cards.** If yours doesn't show in your profile yet, please just wait — it can take a while to appear.

**What it is** — a self-service page to claim your demo Google account, the one with access to the custom Gemini model you'll evaluate.

**How to claim**

1. Go to **[app.outlier.ai/demo-account-claim](https://app.outlier.ai/demo-account-claim)**.
2. Click **Claim Account**.
3. **Reveal** and copy the username and password.
4. Sign in to the demo Google account (also in the Gemini app, for mobile tasks).
5. Start tasking on the custom Gemini model.

**Keep in mind**

- **Gemini runs only on this account** — your personal Gmail doesn't have the custom model.
- Already claimed a Gemini demo account for **Nectarbloom or Power**? Keep using it — **don't claim a second one**, and don't use, share or swap any other account.
- **Start a new chat for every task**, and **never delete a chat** — yours or anyone else's.
- Mobile task? Chat in the **Gemini app**, then export it from your computer with **AI Exporter**.

> 🚫 **If your account doesn't work** — or you see "not eligible" / hit the model limit — **stop and ask in the War Room with your Task ID** before you start the conversation.

![Demo Account Claim — what it is, what to keep in mind, and the five claim steps](media/troubleshooting/demo-1.png)

![Your Demo Account screen in Outlier — click Reveal to copy the username and password](media/troubleshooting/demo-2.png)

## 📣 Gemini mobile: turn off auto model selection

On the Gemini mobile app, Gemini sometimes switches from the required model to another model in the middle of a chat. **A run on the wrong model is not valid.**

**Fix: do this before Turn 1**

1. Open the **Gemini mobile app**.
2. Tap the **Menu** (top left).
3. Go to **Settings > Usage limits**.
4. Toggle **auto model selection off**.

**Notes**

- This is for **mobile only**.
- Check that the **correct model is still selected** before you send Turn 1.

> 📣 Source: [Gemini Mobile: Turn Off Auto Model Selection](https://community.outlier.ai/t/gemini-mobile-turn-off-auto-model-selection/2982084) (Outlier Community)

## 🖥️ Change the model to ChatGPT 6 Astra

For comparison tasks, ChatGPT must run on **cGPT 6 Astra** in **Work mode** (not Instant or "gpt-6-thinking"). This short walkthrough shows how to switch the model:

<video class="hub-video" controls preload="metadata" playsinline>
  <source src="media/videos/chatgpt-astra.mov" />
</video>

[Open the video](media/videos/chatgpt-astra.mov)

## 🔀 Which task type am I on?

Check the **Scenario Details** step of your task before you start.

- **Comparison task (3 models):** run Gemini at **gemini.google.com** (web) or the **Gemini app** (mobile), with auto model selection turned off.
- **Single-model task** (Scenario Details shows **🤖 MODEL — GOOGLE AI MODE, GEMINI 4 HYDROGEN**): run the whole chat in **Google Search → AI Mode** (web) or the **Google app** (mobile). **Do not** use the Gemini app or gemini.google.com for this type.
- **AI Mode vs Gemini App (UK & KR):** two products on Gemini 4 Hydrogen (AI Mode and the Gemini App in Chat mode), factuality only, no ranking. See its own guide under Materials, "AI Mode vs Gemini App".

**TL;DR for AI Mode tasks**

- **Share link not working?** Turn off **SafeSearch** (top of the chat → profile → SafeSearch → off), then try again. Still stuck? Send the **taskID** to a QM in the War Room or community.
- **The upload PDF:** export the chat as **MHTML** (Chrome → Save As → Web Page, Single File), then have **Claude** turn it into `trajectory_a.pdf` (see the section below). Don't print to PDF.
- **Only the last message showing?** Turn on **search history**.
- Select **Gemini 4 Hydrogen** and capture the Model Check screenshot with **AI Mode** visible before Turn 1.

### Connect Google Workspace to Google AI

Google Workspace is **off by default**, so AI Mode can't send emails by the end of the run. **Turn it on before you start the run.** Walkthrough:

<video class="hub-video" controls preload="metadata" playsinline>
  <source src="media/videos/connect-workspace.mov" />
</video>

[Open the video](media/videos/connect-workspace.mov)

Full steps are in the Instructions (Materials), section 2.

## 💾 Make the AI Mode transcript PDF (MHTML → Claude → PDF)

Printing to PDF trimmed long messages and was the #1 send-back. This solution generates a clean transcript PDF with no truncation.

1. **Export the chat as MHTML.** Open the completed conversation in **Chrome**. Scroll from your first prompt to Gemini's final reply and click **Show more** on every shortened message. Press **Ctrl+S** (Windows) / **⌘S** (Mac), choose **Web Page, Single File**, and save the `.mhtml` file.
2. **Attach the MHTML to Claude.** Sign in with the **Claude Max account created for Beehive**. Open a new Claude chat and attach the `.mhtml` file you just saved.
3. **Send this exact prompt** with the attachment:
   > Create a downloadable PDF from the transcript below. Include every user message and Gemini reply in full, in the original language and order. Preserve the wording, speaker labels, lists, tables and code. Include only the transcript in the PDF.
4. **Download and check the PDF.** Compare it with the original chat: every prompt and reply in full and in order, including the ends of long messages and text across page breaks.
5. **Upload only `trajectory_a.pdf`.** Rename the downloaded PDF if needed, then attach it to the trajectory upload field.

<video class="hub-video" controls preload="metadata" playsinline>
  <source src="media/videos/pdf-solution.mov" />
</video>

[Open the video](media/videos/pdf-solution.mov)

## 💳 Payment & credit card

### Activate your virtual card

Open **your account → Pay → Virtual Cards → Virtual Card → Activate**, read the Terms and Conditions, and **Accept**. You'll then see the card details you need to buy the required AI plans.

> **If the virtual card doesn't show or doesn't work:** go ahead and make the purchase, then start a reimbursement process (below).

🎬 **Walkthrough video:** [Credit-card activation](https://static.remotasks.com/uploads/6acea9883df4673657552416/credit%20card%20(2)%20(1).mp4)

### Reimbursements

Every purchase for this project must use the **credit card assigned to you in Outlier**. The **reimbursement form is only for one exceptional case**: you had a real problem with your assigned card and couldn't pay with it (for example, the payment didn't go through). **Only then** may you use your own card.

Submit the form with **(1)** screenshots of your receipt(s) and **(2)** a screenshot of the issue with the assigned card, and you'll be reimbursed.

- **Purchases on a personal card without a documented card issue are not reimbursed.**
- Questions about setting up or using the assigned card? **Don't use the form — join the War Room** and the team will help.
- Reimbursement form: **[forms.gle/DeWyxWghkPFds6h36](https://forms.gle/DeWyxWghkPFds6h36)**

### Accounts and subscriptions

Create **one new email address** and use it to buy **both** your ChatGPT and Claude subscriptions. **Do not** use the demo account for any new subscription.

> Account usage is tracked. These accounts are for project tasks only — personal use will result in removal from the project.

**Get the Claude Max 5x plan:** open **[claude.com/pricing](https://claude.com/pricing)**, select **Max**, log in if needed, choose **Max 5X**, enter your payment details using your virtual card, and subscribe.

![Claude pricing — the Max plan](media/troubleshooting/claude-pricing.png)

![Claude — selecting Max 5X](media/troubleshooting/claude-max5x.png)
