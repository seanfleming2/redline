# Redline

De-AI your designs. A Claude skill that redlines AI product designs: it marks up what reads as default AI output or works poorly as an AI product, and suggests concrete changes. It's the design counterpart to [redraft](https://github.com/seanfleming2/redraft), which does the same for writing.

Give it whatever you have: screenshots, Figma frames, a prototype, a live URL, a PRD or spec, a system prompt. It runs two passes:

1. **Experience review.** Is this a good design *of* an AI product? It checks nine themes drawn from the [AI Design Field Guide](https://www.aidesignfieldguide.com/), a series of interviews with designers at Figma, Anthropic, OpenAI, Midjourney and others: understanding the model, building for future models, chat versus structure, trust, expectations, memory, model behaviour, value and control, then shapes its suggestions with the guide's process advice.
2. **Visual-craft scan.** Does it read as unexamined AI defaults? It looks for clusters of tells from [Signs of AI Design](https://github.com/febbhav/signs-of-ai-design): the indigo gradient, eyebrow chip, three-card row and their successors, plus honesty flags such as invented trust content.

The output is a prioritised report: top changes, findings with severity and the principle behind each, judgement calls where the sources disagree, what's working, and what the input couldn't show.

## Install

**Claude Code:** clone into your skills folder.

```bash
git clone https://github.com/seanfleming2/redline ~/.claude/skills/redline
```

**Claude.ai:** download this repo as a zip and upload it under Settings → Capabilities → Skills.

Then ask something like "redline this" or "de-AI this design" with your screenshot, link or doc attached.

## Structure

```
SKILL.md                     workflow, report format, severity
references/field-guide.md    Field Guide principles by theme, with sources
references/visual-tells.md   visual-tell checklist (CC BY-SA adaptation)
```

## Sources and licence

- The Field Guide principles are paraphrased summaries of interviews by Ryan Mather, Robin Chen and Federico Villa. Read the [original articles](https://www.aidesignfieldguide.com/) for full context; this repo doesn't reproduce them.
- `references/visual-tells.md` is adapted from [Signs of AI Design](https://github.com/febbhav/signs-of-ai-design) by Febian, licensed CC BY-SA 4.0.
- This repository is licensed under [CC BY-SA 4.0](LICENSE).

Both sources are living documents. The Field Guide adds articles monthly and the tells decay as models change, so expect to refresh the reference files.
