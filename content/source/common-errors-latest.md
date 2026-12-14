These are the mistakes behind most send-backs in the latest batches. A two-minute check before you submit saves a full redo.

### 📄 Gemini-only: PDFs

- **Trimmed or collapsed PDFs are the #1 send-back.** Don't print to PDF; it trims long messages. Export the chat as **MHTML** (Chrome → Save As → Web Page, Single File) and have **Claude** turn it into the transcript PDF (`trajectory_a.pdf`). See Troubleshooting for the steps.
- Before exporting, scroll the whole chat and click **Show more** on every shortened message. Then check the PDF: every **"You"** block shows your **own full text** in full, with nothing truncated or cut across page breaks.
- The link must be **`share.google/aimode/…`**. A **`share.gemini.google`** link means you ran it in the Gemini app, which is a **fail**.

### 🤖 Models and screenshots

- **Wrong model or mode fails:** GPT-6.2 Astra, Fable 5.2, Gemini 4 Neon, Gemini in Chat mode, or the Gemini app instead of AI Mode.
- **Use:** cGPT 6 Astra, Claude Fable 5.1, Gemini Carbon/Argon in **Task mode**, and Gemini 4 Hydrogen in **AI Mode** (for the Gemini-only tasks).
- Take a **new screenshot for every conversation, before you send the first prompt**, with the model (and Task mode) visible.
- No reused screenshots, none from another chat, and none taken after the chat.

### 📦 Uploads

- **Put the right JSON in the right slot** — no Claude export in the Gemini slot.
- ChatGPT and Claude need **public share links** (`chatgpt.com/share/…`, `claude.ai/share/…`). Snippet links, `/c/` links, Claude Code links and artifact links all fail.
- Give the models **exactly** the files in the task's attachment link. No placeholders, no files from another task.

### 💬 The conversation

- Paste the **pre-seeded prompt word for word** as your first message. No onboarding chat before it ("I'm done connecting tools" = fail).
- If the model asks a question it needs to do the task, **answer it** in your next turn. Ignoring it means a redo.
- **Cover every next step** in the task.
- Don't re-send the same prompt after a proper answer, and don't paste the model's reply or your own notes in as a prompt.
