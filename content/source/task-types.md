## 🔀 Two task types: check before you start

Tasks now come in two types. Check the **Scenario Details** step of your task to see which one you have.

**Comparison tasks (the original ones).** You chat with **3 models** (A, B and C), rate each one, and rank them. Run Gemini (Carbon) at **gemini.google.com** on web, or in the **Gemini app** on mobile (turn auto model selection off first). Trajectory JSON and artifacts zip as before.

**Single-model tasks (Google AI Mode, Gemini 4 Hydrogen).** The Scenario Details step shows **🤖 MODEL — GOOGLE AI MODE, GEMINI 4 HYDROGEN**. You chat with **one model only**, so you rate one model and there is **no ranking step**.

> 🆚 **UK & KR:** there is also a separate task type, **AI Mode vs Gemini App** (two products on Gemini 4 Hydrogen, factuality only, no ranking). It has its own guide: open **Materials → AI Mode vs Gemini App**.

> ⚠️ AI Mode is **NOT** done on the Gemini app. Do not use the Gemini app or gemini.google.com for this task type.

**What to do for a single-model task:**

1. Go to **Google Search** and open **AI Mode** (on mobile, use the **Google app**). Sign in with your **demo account** and select **Gemini 4 Hydrogen** before Turn 1. There is no Task mode, just pick the model.
2. **Turn on search history** for the demo account before you chat (otherwise only the last message shows up).
3. Take the **Model Check screenshot** before Turn 1, with **Gemini 4 Hydrogen** and **AI Mode** visible (see below).
4. Run the whole conversation.
5. Click **Share** in AI Mode and copy the public link (it looks like `share.google/…`). Do not paste the address-bar URL.
6. **Make the transcript PDF and upload it.** Export the chat as MHTML, turn it into a PDF with Claude, check it, and upload `trajectory_a.pdf`. Full steps and the walkthrough are below. No trajectory JSON is needed.
7. Upload the artifacts zip (and the attachments.zip if the task has an ATTACHMENTS block), then rate and score the one model.

### Make the transcript PDF (MHTML → Claude → PDF)

This generates a clean transcript PDF with no truncated messages.

1. **Export the chat as MHTML.** Open the conversation in **Chrome**. Scroll from your first prompt to Gemini's final reply and click **Show more** on every shortened message. Press **Ctrl+S** (Windows) / **⌘S** (Mac), choose **Web Page, Single File**, and save the `.mhtml` file.
2. **Attach the MHTML to Claude.** Sign in with the **Claude Max account created for Beehive**, open a new Claude chat, and attach the `.mhtml` you just saved.
3. **Send this exact prompt** with the attachment:
   > Create a downloadable PDF from the transcript below. Include every user message and Gemini reply in full, in the original language and order. Preserve the wording, speaker labels, lists, tables and code. Include only the transcript in the PDF.
4. **Download and check the PDF.** Compare it with the original chat: every prompt and reply in full and in order, including the ends of long messages and text across page breaks.
5. **Upload only `trajectory_a.pdf`.** Rename the downloaded PDF if needed, then attach it to the trajectory upload field.

<video class="hub-video" controls preload="metadata" playsinline>
  <source src="media/videos/pdf-solution.mov" />
</video>

[Open the video](media/videos/pdf-solution.mov)

![AI Mode Model Check: Gemini 4 Hydrogen, with AI Mode visible](media/image4.png)

### Connect Google Workspace to Google AI

Google Workspace is **off by default** in AI Mode, so the model can't send emails by the end of the run. **Turn it on before you start the run.** This short walkthrough shows how:

<video class="hub-video" controls preload="metadata" playsinline>
  <source src="media/videos/connect-workspace.mov" />
</video>

[Open the video](media/videos/connect-workspace.mov)

> 💡 **TL;DR for AI Mode.** Share link not working? Turn off **SafeSearch** (top of the chat → profile → SafeSearch → off), then try again; still stuck, send the taskID to a QM. Only the last message showing? **Turn on search history.** For the upload, export the chat as **MHTML** and have **Claude** turn it into `trajectory_a.pdf` (walkthrough above).

Full step-by-step is in the Instructions (Materials page), section 2, "Reading your task row".
