# Copy tells inside designs

Words are part of the design, and on a well-made site they're often the last place the default AI look survives. This file adapts the patterns catalogue from the [redraft](https://github.com/seanfleming2/redraft) skill, which is itself adapted from Wikipedia's [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) (CC BY-SA 4.0), narrowed to the copy that appears in interfaces, landing pages, decks and AI assistant replies. Shared under CC BY-SA 4.0.

Redline handles design copy itself: flag the pattern, quote the line, and write the replacement. Don't send the user to another skill for it. If a whole long document (a PRD, an article, a case study body) reads as AI-written prose, add one line saying a dedicated writing pass, such as redraft, would help, because a design audit shouldn't turn into a line edit of every paragraph.

## The test

For every flagged line, ask: **does this tell the reader anything?**
- If it does, say it plainly and specifically: the actual fact, number, name, outcome or example.
- If it doesn't, cut it.
- Never invent a fact to fill the gap. If a claim has nothing concrete behind it, say what's missing ("name the customer", "give the actual turnaround time").

Judge by density, not single instances. One "seamless" means nothing; a headline, subhead and three cards that all follow the same formula are a finding. Count a copy pattern towards the AI-look score only when it repeats or clusters.

## Patterns

Ratings for the score: ★ = **strong**; unmarked entries under sentence shapes, empty claims and assistant replies = **moderate**; formatting habits = **weak**. These ratings override the short copy list in `visual-tells.md`. Placeholders and residue are honesty problems: report them, but don't score them.

**Sentence shapes**
- ★ **Negative parallelism:** "Not just X, it's Y", "It's not X, it's Y", "Y, not X", "X rather than Y", "No X. No Y. Just Z." The commonest current tell in headlines and section titles. Ask whether anyone believes X; if not, just say Y. Allow at most one per page.
- **Rule of three:** "Build, ship, scale"; three adjectives in a row; every list exactly three items long. Keep the items that are true and worth saying.
- **Aphorism headlines and closers:** a punchy maxim ending each section or used as a heading ("Where ideas become reality", "Built for the way you work", "Let's make something great together"). Replace with a specific statement of what happens or what to do.
- **"Topic: subtitle" on every heading:** fine once; a fingerprint when every section uses it.
- **Uniform rhythm:** every sentence 8–20 words, heavy on commas and full stops (the post-2026 pattern that replaced em dashes). Vary length.
- **Em dashes at high density**, especially spaced ones. Keep the occasional one.

**Inflated or empty claims**
- ★ **Weightless headline:** could describe any product ("Build faster. Ship smarter.", "Your X, supercharged by AI", "Transform your X with Y", "the all-in-one platform").
- ★ **Inflated significance:** "a pivotal moment", "a testament to", "redefining the future of X", "shaping the conversation".
- ★ **"-ing" tails:** a factual line with an editorial clause bolted on (", empowering teams to…", ", ensuring a seamless experience"). Cut the tail; if its claim is real, make it its own sentence.
- **Buzzwords at density:** streamline, supercharge, empower, unlock, unleash, elevate, seamless, robust, world-class, enterprise-grade, best-in-class, cutting-edge, game-changing, "in today's fast-paced world". Mid-2026-on vocabulary to watch: leverage, foster, practical, clearer, steady, quietly, matters, dependable, multifaceted.
- **Avoiding "is" and "has":** "serves as", "stands as", "boasts", "features", "offers" where "is" or "has" would do.
- **Vague proof:** "trusted by leading teams", "featured in top publications", "experts agree". Name who, or cut it.

**Formatting habits**
- **Title Case on every heading, button and label** by reflex. Pick a case convention on purpose; sentence case usually reads more human.
- **Bold-label bullets** ("**Fast:** text") repeated through a page or deck.
- **Emoji as headings or bullets** (🚀 ✨ 🧠 🎯) in a product or business context.
- **FAQ that repeats the page:** questions whose answers are already in the cards above.
- **Generic footer blurb:** "a team of passionate X building the future of Y".

**Assistant replies (when auditing an AI product's output or system prompt)**
- ★ **Chatbot chatter in the product:** "Certainly!", "Great question!", "I hope this helps!", "Let me know if you have any other questions", "As an AI…". Usually wrong for in-product UI.
- ★ **Placeholders and residue** shipped to users: `[Your Name]`, `20XX`, `example.com/source1`, citation artefacts such as `oaicite` or `[cite: 3]`.
- **Hedging boilerplate:** "It's important to note…", "may vary", "should not be treated as… rather than…". Say what's known, once.
- **Sycophantic openers** and enthusiastic agreement before every answer (overlaps with the Field Guide's sycophancy checks).

## Don't over-correct

These are not tells on their own; leave them alone unless they fail the test above:
- good grammar, a formal register in a formal product, or a single em dash, triad or "however";
- a mix of casual and formal tone;
- one well-earned contrast line that corrects a misunderstanding readers really have (for example "no credit card needed" on a sign-up form, where people expect to be asked for one).

Don't swap one tic for another: rewrites often introduce new "not X but Y" lines, triads or uniform sentence lengths. Reread your suggested replacements for the same patterns before putting them in the report.

## Writing the replacement

In the finding, quote the original line, name the pattern in a few words and give the rewrite. Keep the author's voice and every real fact; only remove the tell. Rewrites should be specific to this product: if you can't write one without inventing a fact, ask for the fact instead.

<!-- end of redline reference: copy-tells -->
