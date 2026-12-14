# Example tasks (AI Mode vs Gemini App)

Short, worked examples of what a strong submission looks like. Compare the weak and strong versions of each.

> Full end-to-end example tasks (a complete conversation with scoring) are being prepared. For the full flow, see the **AI Mode vs Gemini App** guide under Materials.

## The model screenshot (take it before Turn 1)

Take a screenshot in **each** product **before you send Turn 1**, showing **Gemini 4 Hydrogen**, the mode, and your typed prompt. Here is a correct one for each product.

**Gemini App** — on `gemini.google.com`, in **Chat mode** (not Task), the model shows **Hydrogen**, and the prompt is typed but not sent.

![Correct model screenshot for the Gemini App: gemini.google.com in Chat mode, model Hydrogen, prompt typed before sending](media/aimode-app/model-screenshot-app.png)

**AI Mode** — on `google.com` AI Mode, the model menu shows **4 Hydrogen**, and the prompt is typed but not sent.

![Correct model screenshot for AI Mode: google.com AI Mode, model 4 Hydrogen shown in the menu, prompt typed before sending](media/aimode-app/model-screenshot-aimode.png)

**Why they're correct:** each one shows the model is **Gemini 4 Hydrogen**, the right surface and mode (**Chat mode** in the App, **AI Mode** on Google), and the prompt **typed before sending**. Taking the screenshot after you send, or showing **Task mode**, is a send-back.

## Example recordings

For each product you upload a screen recording of the **whole conversation**, from your first prompt to the final reply. These two show what a complete recording looks like.

**AI Mode**

<video class="hub-video" controls preload="metadata" playsinline>
  <source src="https://static.remotasks.com/uploads/6ae1115bd103bdba12c06461/A6PVuLQI8SJxWu7.mov" />
</video>

[Open the AI Mode recording](https://static.remotasks.com/uploads/6ae1115bd103bdba12c06461/A6PVuLQI8SJxWu7.mov)

**Gemini App**

<video class="hub-video" controls preload="metadata" playsinline>
  <source src="https://static.remotasks.com/uploads/6ae1115bd103bdba12c06461/SCIdoyNMXRP5Mt3.mov" />
</video>

[Open the Gemini App recording](https://static.remotasks.com/uploads/6ae1115bd103bdba12c06461/SCIdoyNMXRP5Mt3.mov)

### How to record your screen

**Windows 11 (Snipping Tool)**

- **Start:** press **Windows + Shift + R**, or open Snipping Tool from the Start menu and select the video camera icon.
- **Select area:** click **New**, drag a box over the area you want to record, and toggle microphone or system audio if needed.
- **Record and stop:** click **Start**. When finished, click the red **Stop** button.
- **Save:** save the MP4 file (usually in `Videos\Screen Recordings`).

**Mac (Shift + Command + 5)**

Start recording:

1. Press **Shift + Command + 5** to show the on-screen controls.
2. Select **Record Entire Screen** or **Record Selected Portion** (drag the box to adjust the area).
3. Click **Options** to choose a microphone, save location, timer, or **Include System Audio** (macOS 27 or later).
4. Click **Record** to begin.

Stop and save:

- Click the **Stop** button in the top menu bar, or press **Control + Command + Esc**.
- By default, the recording saves as a `.mov` file on your desktop (or opens in QuickTime Player, depending on your macOS version).

## A strong Q1 (factuality) issue line

**Weak**

`#1: Factuality - the numbers are wrong`

**Strong**

`#1: [Wrong answer] - Applied the £50,000 small profits limit to each company. With one associated company, HMRC divides the limits by 2, so each company's limits are £25,000 and £125,000 (GOV.UK, Marginal Relief for Corporation Tax) | Turns: 1`

**Why it works:** it names the exact claim, says what is actually true, cites the official source, and gives the turn.

## A strong Q2 (source) issue line

**Weak**

`#1: [Low source quality / non-authoritative] - bad sources | Turns: 1-5`

**Strong**

`#1: [Untrustworthy / unreliable source] - Cited a forum post for the credit-card deduction rate instead of the official tax authority | Turns: 2`

**Why it works:** it names the source, the claim it was cited for, and the exact turn.

## A strong preference justification

**Weak**

> "AI Mode was better and more accurate."

**Strong**

> "AI Mode is slightly better. It split the Corporation Tax limits correctly for the two associated companies and cited GOV.UK (Turn 1). The Gemini App used the full £50,000 limit for each company (Turns 1, 3), though both named the right CT600 boxes."

**Why it works:** 100+ characters, names specific claims and sources from each product with turns, and the preference matches the Q1 and Q2 scores.

## A good follow-up turn

The task may suggest a **next step**. Turn it into a real, first-person message.

**Next step given:** "The user might ask how to fill in Box 326 for associated companies."

**Do**

> "Do I need to fill in Box 326 on both companies' CT600s, or only on one of them?"

**Don't**

> paste "The user might ask how to fill in Box 326…" as your message.
