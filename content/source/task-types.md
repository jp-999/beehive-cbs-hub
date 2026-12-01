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
6. **Save the conversation as a single file (not a printed PDF).** In Chrome, scroll from the first message to the last so every turn loads, then right-click an empty area → **Save As…** and choose **Web Page, Single File** (one `.mhtml` file). Save it (for example `trajectory_a`), reopen it in Chrome to confirm every prompt and reply is there, and upload it. No trajectory JSON is needed. (See the walkthrough below.)
7. Upload the artifacts zip (and the attachments.zip if the task has an ATTACHMENTS block), then rate and score the one model.

### Save the conversation (walkthrough)

We've replaced printing to PDF with **saving the page as a single file (.mhtml)** — it captures the whole conversation, so nothing gets trimmed.

<video class="hub-video" controls preload="metadata" playsinline>
  <source src="media/videos/save-mhtml.mov" />
</video>

[Open the video](media/videos/save-mhtml.mov) · [See an example saved file](media/samples/aimode-example.html)

![AI Mode Model Check: Gemini 4 Hydrogen, with AI Mode visible](media/image4.png)

### Connect Google Workspace to Google AI

Google Workspace is **off by default** in AI Mode, so the model can't send emails by the end of the run. **Turn it on before you start the run.** This short walkthrough shows how:

<video class="hub-video" controls preload="metadata" playsinline>
  <source src="media/videos/connect-workspace.mov" />
</video>

[Open the video](media/videos/connect-workspace.mov)

> 💡 **TL;DR for AI Mode.** Share link not working? Turn off **SafeSearch** (top of the chat → profile → SafeSearch → off), then try again; still stuck, send the taskID to a QM. Only the last message showing? **Turn on search history.** Save the chat with **Save As → Web Page, Single File** (`.mhtml`), not Print to PDF.

Full step-by-step is in the Instructions (Materials page), section 2, "Reading your task row".
