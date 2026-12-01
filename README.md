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

## Updating

Your copy doesn't update itself. To get the latest version:

- **Claude Code:** `git -C ~/.claude/skills/redline pull`
- **Claude.ai:** download the new ZIP, delete the old skill, and upload the new one.

Before a review, the skill tries once per conversation to check GitHub for a newer version. If there is one, it uses the latest reference files and tells you an update is out. If it can't reach GitHub (web access is off, or your plan blocks it), it uses its own copy and says nothing, unless that copy is more than 60 days old. Ask "is redline up to date?" to run the check and see what happened. Claude Code may ask your permission for the fetch the first time.

`Skill version` near the top of `SKILL.md` is the date, with `.2`, `.3` and so on for another release the same day. The update check and the feedback links both read it. A pre-commit hook in `.githooks/` bumps it automatically whenever a commit changes `SKILL.md` or `references/`, unless the commit already changes the version. Turn the hook on once per clone:

```bash
git config core.hooksPath .githooks
```

If you fork the skill, change the GitHub URLs in the "Staying current" section of `SKILL.md` too.

## Feedback

After each review, the skill offers a pre-filled link to an anonymous rating form, and offers it again when you push back on a score or finding. The link carries the skill version, the kind of input, the score band and what went wrong, never your link, file or copy. Responses are used to recalibrate the score and the tells.

If you fork the skill, run `feedback/create_feedback_form.gs` in [Google Apps Script](https://script.google.com) to make your own form. Then replace the form URL and `entry.` IDs in the Feedback section of `SKILL.md`.

## Structure

```
SKILL.md                     workflow, scoring, report format, severity, update check, feedback
references/visual-tells.md   visual signs of the default AI look (CC BY-SA adaptation)
references/copy-tells.md     copy signs inside designs, from redraft (CC BY-SA)
references/deck-tells.md     slide-deck signs and presentation gaps
references/figma-files.md    routing Figma inputs and using the file as evidence
feedback/create_feedback_form.gs   Apps Script that builds the feedback form and its responses Sheet
.githooks/pre-commit         bumps Skill version on commits that change the skill
references/field-guide.md    Field Guide principles by theme, with sources
```

## Sources and licence

- The Field Guide principles are paraphrased summaries of interviews by Ryan Mather, Robin Chen and Federico Villa. Read the [original articles](https://www.aidesignfieldguide.com/) for full context; this repo doesn't reproduce them.
- `references/visual-tells.md` is adapted from [Signs of AI Design](https://github.com/febbhav/signs-of-ai-design) by Febian, licensed CC BY-SA 4.0.
- `references/deck-tells.md` includes the slides entries from Signs of AI Design (CC BY-SA 4.0); its other entries are redline's own.
- `references/copy-tells.md` is adapted from [redraft](https://github.com/seanfleming2/redraft)'s catalogue, itself adapted from Wikipedia's Signs of AI writing, CC BY-SA 4.0.
- This repository is licensed under [CC BY-SA 4.0](LICENSE).

All three sources are living documents. The Field Guide adds articles monthly and the tells decay as models change, so expect to refresh the reference files.
