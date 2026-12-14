## 🧪 Demo account

> ⚠️ **You can claim a new demo account only after you pass the Beehive screening course.** If you haven't passed it yet, you won't be eligible for a new account.

**We are currently experiencing some issues with demo accounts.** If yours doesn't show in your profile yet, please just wait — it can take a while to appear.

**What it is** — a self-service page to claim your demo Google account, the one with access to **Gemini 4 Hydrogen** in both **AI Mode** and the **Gemini App**.

**How to claim**

1. Go to **[app.outlier.ai/demo-account-claim](https://app.outlier.ai/demo-account-claim)**.
2. Click **Claim Account**.
3. **Reveal** and copy the username and password.
4. Sign in to the demo Google account in **Chrome on your computer**.
5. Open **AI Mode** (google.com/ai) and the **Gemini App** (gemini.google.com) and start tasking.

**Keep in mind**

- **Gemini 4 Hydrogen runs only on this account** — your personal Google account doesn't have it.
- Already claimed a Gemini demo account for **Nectarbloom or Power**? Keep using it — **don't claim a second one**, and don't use, share or swap any other account.
- **Start a new chat for every task**, and **never delete a chat** — yours or anyone else's.
- These tasks are **desktop web only**.

> 🚫 **If your account doesn't work** — or you see "not eligible" / hit the model limit — **stop and ask in the War Room with your Task ID** before you start the conversation.

![Demo Account Claim — what it is, what to keep in mind, and the five claim steps](media/troubleshooting/demo-1.png)

![Your Demo Account screen in Outlier — click Reveal to copy the username and password](media/troubleshooting/demo-2.png)

## 💾 Make the AI Mode transcript PDF (MHTML → LLM → PDF)

This applies to **AI Mode only** — the Gemini App PDF is still exported with **AI Exporter**. Printing to PDF trims long messages and was the #1 send-back, so use this instead.

1. **Export the chat as MHTML.** Open the completed conversation in **Chrome** on a computer. Scroll from your first prompt to the final reply and click **Show more** on every shortened message. Press **Ctrl+S** (Windows) / **⌘S** (Mac), choose **Web Page, Single File**, and save the `.mhtml` file. **Do not send any more messages after saving.**
2. **Attach it to Claude or any other LLM of your choice** (if you use **Gemini**, do it in a new chat). If you use Claude, sign in with the **Claude Max account created for Beehive**. Attach the `.mhtml` file you just saved and send this exact prompt with the attachment:
   > Create a downloadable PDF from the transcript below. Include every user message and Gemini reply in full, in the original language and order. Preserve the wording, speaker labels, lists, tables and code. Include only the transcript in the PDF.
3. **Download and check the PDF.** Compare it with the original chat: every prompt and reply in full and in order, including the ends of long messages and text across page breaks.
4. **Upload only `trajectory_aim.pdf`.** Rename the downloaded PDF if needed, then attach it to the AI Mode trajectory PDF field.

> For the **Gemini App**, export the chat with **AI Exporter** (https://saveai.net/) and upload it as `trajectory_app.pdf`.

<video class="hub-video" controls preload="metadata" playsinline>
  <source src="media/videos/pdf-solution.mov" />
</video>

[Open the video](media/videos/pdf-solution.mov)

## 🔧 AI Mode quick fixes

- **Share link not working?** Turn off **SafeSearch** (top of the chat → profile → SafeSearch → off), then try again.
- **Only the last message showing in the transcript?** Turn on **search history**.
- **Use the public Share link** — `share.google/aimode/…`, not the browser address bar.
- Select **Gemini 4 Hydrogen** and capture the model screenshot **before Turn 1**.

## 🙋 Still stuck?

Post in the **War Room** with your **Task ID** and a screenshot, or ask a QM. Don't guess — a quick question saves a send-back.
