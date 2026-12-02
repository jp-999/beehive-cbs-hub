# Example tasks (AI Mode vs Gemini App)

Short, worked examples of what a strong submission looks like. Compare the weak and strong versions of each.

> Full end-to-end example tasks (a complete conversation with scoring) are being prepared. For the full flow, see the **AI Mode vs Gemini App** guide under Materials.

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
