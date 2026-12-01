# Deck tells

Signs that a slide deck (PowerPoint, Google Slides, Keynote, Canva, Figma Slides, a PDF export, or a deck from a generator such as Gamma or Copilot) reads as default AI output. Entries marked *(F)* come from section F of `visual-tells.md`, adapted from [Signs of AI Design](https://github.com/febbhav/signs-of-ai-design) by Febian (CC BY-SA 4.0). The other entries and all the ratings that aren't marked *(F)* are redline's own judgement, and should be revised as tells change. Shared under CC BY-SA 4.0.

## How to use this file

The rules in `visual-tells.md` apply here too: score clusters, judge missing decisions rather than style, and don't accuse anyone. Some things are specific to decks:

- **Score deck signs from this file.** It includes section F of `visual-tells.md`, so don't score those entries twice. Generated imagery inside a deck is scored from section D of `visual-tells.md`, and copy from `copy-tells.md`.
- **A mandated template is a brand asset.** If the deck uses the organisation's own master (logo, brand colours, fixed title and footer layouts), don't score the template. Judge what was done inside it.
- **Count a pattern once per deck.** One slide with three icon cards is normal. Ten slides in a row with them is the sign.
- **Cite slides by number** ("slides 3–9"), so the reader can find each one.

**Reliability:** *strong* (rarely accidental; report even alone), *moderate* (meaningful in combination), *weak* (only matters at high density).

## A. Structure and narrative

- Generic scaffold: Intro, Problem, Solution, Benefits, Conclusion, whatever the content *(F)* · moderate. An "In today's fast-paced world" opener *(F)* · strong
- Topic titles on every slide ("Market overview", "Key challenges") where the title could state the point ("Churn doubled in the SMB tier") · moderate
- No visual arc: every slide uses the same layout, and nothing breaks the grid for emphasis *(F)* · moderate
- An agenda slide that lists the section titles of a short deck (under about 10 slides) · weak
- A "Key takeaways" or "Summary" slide that repeats earlier slides word for word · moderate
- A "Thank you" or "Questions?" closing slide with no ask, owner or next step · weak
- *Fix:* write the titles first so they tell the story on their own, then let each slide's layout follow what that slide has to show.

## B. Layout and theme

- Every slide resolved into three or four equal icon cards *(F)* · moderate
- Uniform slide grammar: Title Case "X: Y" titles, three or four same-length bullets each starting with a verb *(F)* · moderate
- Untouched default theme (Office theme, Google Slides "Simple Light", Keynote "Basic White") with its default fonts and colours, where no brand template applies · moderate
- A deck generator's house theme left as it is: Gamma-style card stacks, gradient title slides, the same rounded image cards on every slide · moderate
- PowerPoint Designer or "Magic Design" layouts accepted on most slides, recognisable by the same angled photo crops and colour-block panels · weak
- One accent colour or highlight used on nearly every slide, so nothing stands out · weak
- *Fix:* override the theme's fonts and colours with the brand's, vary layouts by content, and keep emphasis for the one or two slides that need it.

## C. Imagery, icons and data

- Icon soup: icons matched by keyword, not meaning *(F)* · strong when visibly mismatched
- Emoji bullets throughout a business deck *(F)* · moderate
- Stock-metaphor images (handshakes, lightbulbs, chess pieces, mountain summits, people pointing at a screen) on most section slides · weak
- One illustration style or lighting look repeated across unrelated slides, typical of a single image-model prompt (score its signs from section D of `visual-tells.md`)
- Big-number stat slides or decorative charts with round, unsourced numbers *(F)* · honesty problem, report as High and don't score
- *Fix:* use the real screenshot, photo, chart or diagram the slide is about; cite the source for every number; cut images that only decorate.

## D. Honesty flags (report, don't score)

- Unsourced or invented statistics, market sizes or customer logos.
- Leftover generator marks ("Made with Gamma", a Canva or Copilot watermark) in a deck presented as finished.
- Placeholder text ("Click to add title", "Lorem ipsum", "[Company]") on a final deck.
- Generated people presented as real customers or team members.

## E. Presentation gaps (report, don't score)

Like accessibility and build gaps on a site, these are reported as findings whatever the score.

- Body text under about 18pt in a deck meant for presenting, or slides with full paragraphs meant to be read aloud.
- Low contrast: text on busy photos, or light grey on white.
- Text overflowing or cut off by its placeholder, or fonts that change from slide to slide because slides were pasted in from other decks.
- Missing alt text on images that carry meaning, or a reading order that doesn't match the visual order (matters when the deck is shared as a file).
- No slide numbers on a deck that will be sent and discussed afterwards.

<!-- end of redline reference: deck-tells -->
