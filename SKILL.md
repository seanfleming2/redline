---
name: redline
description: De-AI your designs. Redline (mark up) a design and suggest concrete changes so it stops reading as default AI output and works well as an AI product. Two passes: an experience review grounded in the AI Design Field Guide (designers from Figma, Anthropic, OpenAI, Midjourney) and a scan for the generic "AI look" grounded in the Signs of AI Design catalogue. Use when the user says "redline", "de-AI this design", "does this look AI-generated / vibe-coded / generic", "make this less templated", or shares a screenshot, Figma frame, prototype, live URL, PRD, spec or system prompt for an AI feature or product and asks for a review, critique, audit or feedback. Also use when someone is designing a chatbot, copilot, agent, assistant, memory, personalisation or generative feature and wants a design sanity check, even if they don't say "audit". For prose that sounds AI-written, use a writing skill such as redraft instead.
---

# Redline: AI design audit

Review an AI product design in two passes and return prioritised, actionable changes, each traced to its source.

- **Pass 1, experience review:** is this a good design *of* an AI product? Grounded in the AI Design Field Guide. Read `references/field-guide.md`.
- **Pass 2, visual-craft scan:** does it look like unexamined AI defaults? Grounded in Signs of AI Design. Read `references/visual-tells.md`.

Run them in that order. If the interaction model is wrong, polishing gradients and card radii is wasted work; find the right shape first, polish second. The final report still ranks every finding by severity, whichever pass found it.

## Step 1: Work out what you've been given

Inputs vary. Identify the type, because it decides what you can honestly assess:

| Input | Pass 1 coverage | Pass 2 coverage |
|---|---|---|
| Screenshot / Figma frame | Partial: layout, affordances, discoverability, feedback UI visible on screen | Full for UI |
| Several screens / a flow / prototype | Good: add onboarding, trust-building, error and edge states | Full for UI |
| Live URL | Good if you can load and use it; note anything behind sign-in | Full, including copy and source-level tells if visible |
| PRD / spec / brief | Strong on model design, scaffolding, value, scope, evals | Copy only, or skip |
| System prompt / agent config | Strong on model behaviour, honesty, sycophancy, memory, tool design | Skip |
| Mixed | Combine | Combine |

If the input is ambiguous (you can't tell what the product does, who it's for, or which part to review), ask one short question before starting. Otherwise make a sensible assumption, state it, and proceed.

"De-AI this" on a document (PRD, spec, brief) means the design it describes, not its prose: review what the product will do and how it will look. If the prose itself reads as AI-written, add one line suggesting a writing pass (for example the redraft skill) rather than editing the wording here.

Before judging, write down in two or three lines: what the product does, who the user is, and what the AI is responsible for. Many findings depend on this, for example whether chat is the right shape, or whether a capability is a chore-remover or a new ability.

## Step 2: Pass 1, experience review

Read `references/field-guide.md`. Themes 1–9 are the checks to run, each with what good looks like, common failures and the interviewee each idea comes from. Theme 10 (process signals) is not a source of findings; use it to shape how you phrase the changes.

Work through themes 1–9, but only report the ones where you found something. A theme that the input can't speak to goes in "Not assessed", not silently dropped, because the reader needs to know what the audit didn't cover.

For each issue, ask: what would the user actually experience, and what would they do next? Findings rooted in a concrete moment ("a first-time user lands on an empty prompt box with no examples") are far more useful than abstract ones ("discoverability could be improved").

Where the guide's contributors disagree (for example chat as a strong default versus chat as a shapeless box that needs structure), present it as a judgement call with both sides and your recommendation for *this* product. Don't pretend there's a single rule.

## Step 3: Pass 2, visual-craft scan

Skip this pass if there's nothing visual or no copy to inspect, and say so. For a document with only a few lines of product copy (a PRD's greeting or button labels), don't hunt for clusters: check that copy against section C of the tells file in at most one short finding, and put "visual design" under Not assessed.

Read `references/visual-tells.md`. The core rules matter more than the list:

1. **Clusters, not single signs.** One rounded card or one Inter heading means nothing. Report a visual finding when several defaults co-occur with no deliberate choice anywhere, or when a single sign is rated *strong*.
2. **Judge missing decisions, not style.** The problem is never "this uses Inter"; it's "nothing here looks chosen".
3. **Never treat a match as an accusation.** The aim is a more distinctive, deliberate design, not proving AI authorship. Phrase findings as "this reads as default" and propose a specific deliberate alternative.

Always report the *strong* honesty flags regardless of cluster size: invented trust content (user counts, logos, testimonials), fabricated chart data, unresolved placeholders, leftover generator credits. Report them once, as a High experience finding (they're trust failures first), and cite the tells file alongside the Field Guide in its Basis.

## Step 4: Write the report

Use this structure:

```markdown
# Redline: [product or screen name]

**What I reviewed:** [input type and scope, plus any assumptions]
**Product in one line:** [what it does, for whom, what the AI is responsible for]
**Short answer:** [If the user asked a direct question ("does it look vibe-coded?", "is this ready for review?"), answer it in one or two sentences. Otherwise, the overall verdict in one sentence.]

## Top changes
[The 3–5 most important changes across both passes, highest impact first. One line each, ending with the finding's title in brackets so readers can find it. Don't use markdown anchor links; they break when the report is pasted elsewhere.]

## Experience findings
### [Short finding title] · [High / Medium / Low]
- **What's happening:** [specific observation, pointing at the screen, section or line]
- **Why it matters:** [the user consequence]
- **Change:** [concrete, buildable suggestion]
- **Basis:** [theme + contributor, e.g. "Trust and truth: Zweig, Choi"]

## Visual-craft findings
[Same format, with the heading as "### [title] · [severity] · reliability: [strong / moderate / weak]". Group clustered signs into one finding, e.g. "Default SaaS template: indigo gradient + eyebrow chip + three-card row + Lucide Sparkles". Accessibility and build gaps found while scanning go here too.]

## Judgement calls
[Where sources disagree or the right answer depends on context you don't have. State both sides and your recommendation.]

## What's working
[2–4 genuine strengths, with the principle each one satisfies. Keep it brief and specific.]

## Not assessed
[What this input couldn't show and what to share to cover it, e.g. "Memory behaviour: share a multi-session transcript".]
```

### Severity
Severity is about consequences for users and the business; reliability (visual findings only) is about how sure you are the pattern is an unexamined default. Keep them separate: a strong-reliability cluster can still be Low severity.
- **High:** breaks trust, misleads users, risks safety, privacy or legal exposure (health, children's or recorded data, consent, payments), blocks the core value, or creates a failure the user can't recover from. Examples: irreversible agent actions with no confirmation, fabricated trust content, users can't discover what the product does.
- **Medium:** meaningful friction; a missed opportunity tied to the product's core value; scaffolding likely to block next-generation models; accessibility gaps (raise to High if they block the core task); a default-look cluster on a page whose job is to differentiate the product, such as a marketing site.
- **Low:** polish, visual-default clusters with no functional cost, copy refinements.

### Writing the suggestions
- Make every change concrete enough to act on: name the element, what to change it to, and why. "Show a 'Memory updated' chip with a hover preview and an undo link" beats "add feedback for memory".
- Prefer the smallest change that fixes the issue. Several of the source designers warn against over-building scaffolding that the next model makes obsolete; say when a fix is a stop-gap for today's model and when it's durable.
- Cite the basis briefly. The reader should be able to see which principle drives each suggestion without the report becoming a book report.
- Don't pad. If the design is strong, say so and keep the report short.

## Sources

- AI Design Field Guide, interviews by Ryan Mather, Robin Chen and Federico Villa: https://www.aidesignfieldguide.com/ (six articles to November 2026; see `references/field-guide.md` for per-article links). Principles are paraphrased; read the originals for full context.
- Signs of AI Design by Febian, CC BY-SA 4.0: https://github.com/febbhav/signs-of-ai-design. `references/visual-tells.md` is an adaptation and is shared under the same licence.
