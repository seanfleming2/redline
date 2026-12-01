# Visual tells of the default "AI look"

Adapted from [Signs of AI Design](https://github.com/febbhav/signs-of-ai-design) by Febian (snapshot of 31 July 2026), licensed [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). This file is an adaptation, condensed and reframed as audit checks, and is shared under the same licence. See the original for full entries, explanations and sources.

## How to use this file

Rules of interpretation (from the original, and the most important part):

1. **Stack signs, never single ones.** Nearly every pattern here is legitimate on its own, and many were human design trends first. The signal is many defaults co-occurring with no deliberate choice anywhere.
2. **Judge missing decisions, not style.** The problem isn't Inter; it's Inter chosen by nobody, next to twenty other unchosen defaults.
3. **Not an accusation.** Spotting defaults says nothing about effort or honesty. Frame findings as "reads as default" with a specific alternative.

**Reliability:** *strong* (rarely accidental; report even alone), *moderate* (meaningful in combination), *weak* (only matters at high density).
**Status:** tells decay as models change. Purple gradients are migrating towards cream palettes and italic serifs. Don't cite the outdated tells at the bottom as evidence.

How to use with the score: each distinct unchosen sign in sections B and D–F adds points by its reliability (see SKILL.md). Section A (honesty) and code-level quality gaps are reported but not scored, and copy signs are scored from `copy-tells.md`. In the report, group co-occurring signs into one finding ("default SaaS template"), give the cluster an overall reliability, and propose a deliberate alternative grounded in the product's brand or purpose. The fix principle throughout is: **make it a decision, not a default.**

## Contents
- A. Always-report honesty flags
- B. Interfaces and websites
- C. Copy inside the design
- D. Images, illustration and video
- E. Logos and branding
- F. Slides and documents
- G. Outdated tells (don't use)

---

## A. Always-report honesty flags (strong)

These mislead users, so report them on their own regardless of clusters.
- Invented trust content: user counts that can't be true, client logo walls without the relationships, testimonials from people who don't exist, compliance badges for audits that didn't happen.
- Fabricated or unsourced chart data; real entity names next to invented statistics.
- Unresolved placeholders ("Platform X", "20XX", lorem ipsum) in something presented as finished.
- Leftover generator credits ("Built with v0", "Built on Lovable") or default favicons in a shipped product.
- Generated headshots or people presented as real.

## B. Interfaces and websites

The common toolchain (Tailwind, shadcn/ui, Lucide, Framer Motion) supplies the defaults that become the look.

**Colour**
- Indigo to violet gradient (Tailwind `indigo-500` / `violet-500`) on heroes and buttons · moderate, migrating
- Cream or beige "tasteful" palette, often with an amber accent; the second-wave default · moderate, rising
- Emerald as the fallback when purple is banned · moderate
- Neon on near-black with coloured glow shadows · weak alone (also the hand-built "Linear style")
- Gradient text on headings or big numbers, carrying no meaning · moderate
- Timid palette: several muted colours at equal weight, no dominant colour or real accent · weak
- *Fix:* palette from the brand; one dominant colour plus one committed accent.

**Typography**
- Inter or a system sans as the only typeface, unchosen · weak alone
- Geist (v0 default), Space Grotesk (the escape from Inter), Instrument Serif · moderate
- Oversized italic serif hero, or one italic serif word in a sans headline, where the tone isn't editorial · moderate, rising
- One family, one weight, size steps too close for hierarchy, crushed letter-spacing, all-caps labels everywhere · moderate in combination
- Monospace body copy for "hacker" flavour on a non-developer product · moderate
- *Fix:* type from the brand; a real scale with clear steps.

**Hero and layout**
- Eyebrow chip or pill ("New", "v2.0", sparkle) above a centred oversized headline · moderate; very recognisable
- The full formula: chip, 64px+ sentence headline, one-line subhead, gradient "Get Started" plus ghost button, glowing orb behind · moderate
- Gradient orbs or blobs behind the hero · moderate
- Exactly three equal feature cards with an icon on top, especially when the content doesn't come in threes · moderate
- Bento grid as the escape from three cards · moderate
- Rounded-square icon tile above every heading · moderate
- 01 / 02 / 03 markers on content that isn't sequential · moderate
- The same tiny uppercase kicker above every section · moderate
- Template page order: hero, logo wall, three cards, testimonial carousel, stats row, three-tier pricing, FAQ, footer CTA · weak alone
- Animated count-up stat banners · strong if numbers are false
- Monotonous spacing: one padding value everywhere, no rhythm · moderate
- *Fix:* let the content decide the count and shape; cut or reorder sections to fit the actual story; vary spacing for emphasis.

**Components and surfaces**
- One large radius (`rounded-2xl`) on everything · moderate
- Untouched component-library theme (shadcn cards exactly as in the docs) · moderate
- Ghost card: hairline border plus wide diffuse shadow on the same card · moderate
- Coloured left-border strip on ordinary (non-alert) cards · strong in decorative use
- Cards nested in cards instead of real hierarchy · moderate
- Glassmorphism with no layering problem to solve · moderate
- *Fix:* override the library's tokens; vary radius by element; commit to one edge treatment.

**Icons and imagery**
- The same few Lucide icons for generic meanings: Sparkles (AI), Zap (fast), Shield (secure), Check, BarChart3, ArrowRight on every button · moderate
- Emoji as feature or section icons in a product UI · strong
- Fake terminal window with traffic-light dots as the hero on a non-developer product · moderate
- Plastic 3D blob illustrations; generated headshots · strong for headshots
- The four-point sparkle as an "AI" label: users don't reliably read it as meaning AI (NN/g). Signals an AI feature label, not authorship. In an AI product audit, check whether AI features are labelled in a way users understand.

**Motion**
- The same fade-up-on-scroll on every section with a uniform stagger · weak
- Bounce and elastic easing · moderate
- Incoherent motion: some elements snap, others animate elaborately, hover states that do nothing, a spinner as the only loading state · moderate
- *Fix:* motion only where it communicates something, consistent across the interface.

**Pricing and footer**
- Three tiers, "Most Popular" in the middle, monthly/annual toggle, "Contact us" enterprise tier, executed template-identically · weak alone
- Generic footer blurb ("a team of passionate developers building the future of X"), four or five standard link columns · weak; attribution links are strong (see A)

**Code-level (if source is available)**
- Verbatim utility stacks (`bg-gradient-to-br from-blue-600 to-purple-500`, `rounded-2xl shadow-lg p-6`), spacing only in uniform multiples, `dark:` on everything.
- Quality gaps that come with generated front ends: missing alt text, skipped heading levels, div soup, no form validation, no keyboard support. Report these as accessibility findings in their own right.

## C. Copy inside the design

A quick list for scanning. For the full set, how to rewrite, and what not to over-correct, use `copy-tells.md`, and score copy signs from there rather than counting them twice.
- Weightless headline that could describe any product ("Build faster. Ship smarter."); "Transform your X with Y"; strict three-beat lines · weak alone
- Buzzwords at density: streamline, supercharge, empower, world-class, enterprise-grade, seamless, robust, unlock, unleash, "in today's fast-paced world" · moderate at density
- Em dashes far above normal rates; "It's not just X. It's Y."; a punchy aphorism closing every section; FAQs that repeat the page · weak per instance, moderate at density
- Title Case on every heading, button and label by reflex · weak
- *Fix:* say what this product specifically does; pick a case convention on purpose.

## D. Images, illustration and video

Use when the design includes generated imagery. Human accuracy at spotting AI images is barely above chance, so stack signs heavily.
- **Most durable (strong):** shadows that disagree; wrong reflections; broken background geometry (windows off-grid, stairs to nowhere); nonsensical object logic; garbled *secondary* text (signs, small print; headline text is now often clean); cloned or smeared crowds; ears, glasses and jewellery that melt or mismatch; hands under load (gripping, interlaced).
- **Moderate:** yellow or sepia cast (OpenAI family); epic-cinematic grade on mundane subjects (Midjourney house look); uniform fake bokeh; too-perfect symmetry; texture without irregularity; eye catchlight mismatch.
- **Weak alone:** waxy skin; teal-and-orange grade; everything saturated; dead-centre framing.
- **Illustration styles:** corporate Memphis people, soft-anime wash, die-cut sticker packs. These are human styles first; attribute only via errors and off-model repeats.
- **Video:** objects appearing or vanishing, shimmering static textures, churning backgrounds, almost-right physics, sliding feet, missing micro-expressions, no room tone.
- *Fix:* real photography or commissioned art where authenticity matters; check second-order details before shipping.

## E. Logos and branding

- Mockup-only delivery: no flat, one-colour or vector version · strong
- Geometric drift: repeated shapes that aren't identical, wobbly curves, inconsistent stroke weights or spacing in wordmarks · strong
- Fails the favicon test: detail that collapses at 24px or in one colour · strong
- Gradient orb with a central void (the AI-company trend; usually human-designed) · weak for authorship, but strong for "looks like every AI company"
- Generic industry motifs (hexagons for tech, shields for finance); low-poly animal heads · weak

## F. Slides and documents

For decks, `deck-tells.md` includes these entries and adds more. Score decks from that file, and use this list for other documents.

- Every slide resolved into three or four equal icon cards · moderate
- Icon soup: icons matched by keyword, not meaning · strong when visibly mismatched
- Uniform slide grammar: Title Case "X: Y" titles, three or four same-length bullets each starting with a verb, no slide breaks the grid, no visual arc · moderate
- Emoji bullets throughout a business deck · moderate
- Generic scaffold: Intro, Problem, Solution, Benefits, Conclusion, regardless of content; "In today's fast-paced world" opener · moderate; the phrase alone is strong
- Decorative charts with round, unsourced numbers (see A) · strong

## G. Outdated tells (don't use as evidence)

Six fingers on resting hands; garbled *headline* text; grossly asymmetric eyes; the obvious uncanny-valley face. Purple gradients are still active but are migrating to cream, emerald and italic serifs.

## Why it happens (useful context for recommendations)

Unspecified choices fall back to the statistical median of training data; toolchain defaults get emitted verbatim; image models are tuned towards centred, saturated, symmetric and flattering; and generated output feeds the next round of training. The remedy is specificity: brand-led constraints and at least one deliberate departure from the first instinct. This connects to the Field Guide's point that without steering, output drifts to the mean (Wattenberger).

<!-- end of redline reference: visual-tells -->
