# Redline

De-AI your designs. A Claude skill that redlines a design, site or page: it scores how much it reads as default AI output, marks up what to change, and rewrites the copy. It's the design counterpart to [redraft](https://github.com/seanfleming2/redraft), which does the same for writing, and it carries redraft's copy patterns so you don't need both.

Give it whatever you have: screenshots, a Figma file or link (Design, Make, Sites or Slides), a prototype, a live URL, a landing page or portfolio, a slide deck (PowerPoint, Google Slides, Keynote, Canva, Figma Slides or a PDF export), a PRD or spec, a system prompt.

## What you get

1. **An AI-look score (0–100).** Each unchosen default adds points by how reliable a sign it is: the indigo gradient, eyebrow chip and three-card row and their successors, Geist left from the starter, "not X, it's Y" headlines, invented trust content. Decks get their own checks: topic titles on every slide, untouched default or generator themes, icon-card slides, stock metaphors, plus presentation gaps such as text too small for the room. With a Figma connector, it also reads the file's styles, variables and components to tell a chosen pattern from an untouched UI kit. Signs come from [Signs of AI Design](https://github.com/febbhav/signs-of-ai-design) and redraft's catalogue of [AI writing signs](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing). The tally is shown, so you can check it.

   | Score | Band | Meaning |
   |---|---|---|
   | 0–19 | Deliberate | No action needed |
   | 20–39 | A few defaults | Optional tidy-ups |
   | 40–69 | Templated | Real findings with alternatives |
   | 70–100 | Screams AI | Rebuild the look from one deliberate decision |

   If it doesn't read as AI and isn't an AI product, you get a short "no action needed" and that's it.
2. **An experience review, for AI products only.** Nine themes from the [AI Design Field Guide](https://www.aidesignfieldguide.com/), interviews with designers at Figma, Anthropic, OpenAI, Midjourney and others: understanding the model, building for future models, chat versus structure, trust, expectations, memory, model behaviour, value and control.
3. **A prioritised report:** top changes, findings with severity and the principle behind each, rewritten copy, judgement calls where the sources disagree, what's working, and what the input couldn't show.

## Install

**Claude Code:** clone into your skills folder.

```bash
git clone https://github.com/seanfleming2/redline ~/.claude/skills/redline
```

**Claude.ai:** download this repo as a zip and upload it under Settings → Capabilities → Skills.

Then ask something like "redline this", "score my site" or "does this look vibe-coded?" with your screenshot, link, deck or doc attached.

## Structure

```
SKILL.md                     workflow, scoring, report format, severity
references/visual-tells.md   visual signs of the default AI look (CC BY-SA adaptation)
references/copy-tells.md     copy signs inside designs, from redraft (CC BY-SA)
references/deck-tells.md     slide-deck signs and presentation gaps
references/figma-files.md    routing Figma inputs and using the file as evidence
references/field-guide.md    Field Guide principles by theme, with sources
```

## Sources and licence

- The Field Guide principles are paraphrased summaries of interviews by Ryan Mather, Robin Chen and Federico Villa. Read the [original articles](https://www.aidesignfieldguide.com/) for full context; this repo doesn't reproduce them.
- `references/visual-tells.md` is adapted from [Signs of AI Design](https://github.com/febbhav/signs-of-ai-design) by Febian, licensed CC BY-SA 4.0.
- `references/deck-tells.md` includes the slides entries from Signs of AI Design (CC BY-SA 4.0); its other entries are redline's own.
- `references/copy-tells.md` is adapted from [redraft](https://github.com/seanfleming2/redraft)'s catalogue, itself adapted from Wikipedia's Signs of AI writing, CC BY-SA 4.0.
- This repository is licensed under [CC BY-SA 4.0](LICENSE).

All three sources are living documents. The Field Guide adds articles monthly and the tells decay as models change, so expect to refresh the reference files.
