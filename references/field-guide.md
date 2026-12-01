# Field Guide principles for AI experience design

Paraphrased from the six interviews in the [AI Design Field Guide](https://www.aidesignfieldguide.com/) (Ryan Mather, Robin Chen, Federico Villa). Each theme lists the checks to run, what good looks like, common failures and the contributors the ideas come from. Read the originals for full context; this is a working summary, not a substitute.

| Short name | Article |
|---|---|
| Webster | Barron Webster (Figma), "The Rise of the Model Designer", Jan 2026 · [link](https://www.aidesignfieldguide.com/articles/barron-webster) |
| Parrott | Nate Parrott (Anthropic), "Beyond Prototyping", Mar 2026 · [link](https://www.aidesignfieldguide.com/articles/nate-parrott) |
| Wattenberger | Amelia Wattenberger (SHV / Augment), "Sculpting a shapeless medium", Jul 2026 · [link](https://www.aidesignfieldguide.com/articles/amelia-wattenberger) |
| Zweig | Benjamin Zweig (prev. OpenAI), "Designing Memory", Aug 2026 · [link](https://www.aidesignfieldguide.com/articles/benjamin-zweig) |
| Choi | Meaghan Choi (Anthropic), "The Case for Shameless Hope", Oct 2026 · [link](https://www.aidesignfieldguide.com/articles/meaghan-choi) |
| Beiser | Chris Beiser (Midjourney), "Inside the Magic Mirror", Nov 2026 · [link](https://www.aidesignfieldguide.com/articles/chris-beiser) |

## Contents
1. Understand the model before designing the screen
2. Build for today's model without blocking tomorrow's
3. Interface shape: chat versus structure
4. Trust and showing the truth
5. Expectations and discoverability
6. Context, memory and personalisation
7. Model behaviour as a design deliverable
8. Value and where the AI lives
9. Control, steering and flow
10. Process signals (for recommendations, not findings)

---

## 1. Understand the model before designing the screen

The recurring theme of the guide: in AI products, "design is how it works", and how it works is largely the model, its prompt, its context and its tools.

**Checks**
- Is the UI designed around real model output, or around an idealised "perfect case"? Look for mocks with suspiciously tidy, uniform responses.
- Does the design show awareness of what goes in (prompt, user data, tools available) and what comes out (length variance, failure modes)?
- Would the design survive outputs that are much longer, shorter or worse than the mock?
- For specs and prompts: is the model given what it needs to do the job, in a form it handles well? Designers should think about the model as a user too: what tools and context does it need, given that it won't ask for them?

**Good looks like:** prototypes built against the real model with real data; layouts that flex for variable output; inputs structured for the model (e.g. HTML rather than screenshots when fidelity matters).

**Failures:** a "UI wrapper" designed after the fact around whatever the model emits; designs that only work for the demo prompt.

**Sources:** Webster (understand prompt, inputs, tools and evals before designing UI; prototype the AI core before the UI), Parrott (design for the model as a user; give it the format it can grok), Zweig (use the actual model in prototypes, concurrently with the UI), Beiser (the job is mostly the relationship between the user and the model).

## 2. Build for today's model without blocking tomorrow's

Every contributor wrestles with this. Scaffolding that props up today's model is often obsolete within months; designs that assume a better model can fail today.

**Checks**
- Which parts of the design compensate for current model weakness (hard-coded steps, rigid formats, special-case features)? Are they labelled and cheap to remove?
- Does anything shipping now make a likely near-term capability harder to adopt later?
- Is the feature something that improves as models improve, or something a model release will make redundant?
- How much freedom does the model get? Abstract tool-based designs age well but have fewer guardrails today; tightly scripted ones work now but cap the ceiling. Is the balance deliberate?

**Good looks like:** an explicit view across three timescales (what ships next week, what's likely in six to twelve months, what's plausible in two years); designing for the model about six months out while giving users enough feedback to cope with today's failures; failure handling that becomes edge-case handling when the model improves.

**Failures:** heavy bespoke scaffolding (elaborate pipelines, brittle formats) for a problem the next model will solve; or betting on a future model with no fallback for today's users.

**Sources:** Parrott (when to "let the model cook" versus when to put it in a baby chair; avoid hard-coding features models will soon do generally), Zweig (three timescales; scaffolding becomes useless as instruction-following improves; prefer light, human-inspired structure such as recency metadata over elaborate metaphors), Choi (design for the model six months out; build feedback for today's failures), Webster (much product scaffolding was relevant for only six months to a year).

## 3. Interface shape: chat versus structure

The guide's clearest disagreement. Treat it as a judgement call for the specific product.

**Checks**
- Is chat chosen because it's the best fit, or because it's the default? Can you name a concrete problem with chat that a custom interface solves?
- Where the possibility space is large, is natural language used to narrow it? Once it's small, does the UI switch to richer forms (cards, maps, visualisations, controls)?
- Are classic affordances kept where they're better? (Copy and paste, drag to move, a slider, rather than asking the model to rewrite.)
- Does the design give the shapeless medium some bones: lasting objects, building blocks, named states, handholds?
- Would several results beat one? Would parallel, non-blocking requests help exploration?

**Good looks like:** chat as a flexible baseline, with structure added where it removes real friction; plain UI elements inside the conversation for things that must be certain; multiple outputs for divergent tasks.

**Failures:** a chat box and a shrug for a task with clear structure; a bespoke interface that throws away chat's flexibility and familiarity without a reason; "AI-native" meaning AI-only.

**Sources:** Parrott (chat is a great baseline; only replace it if you can name the problem you're solving), Wattenberger (chat flattens away affordances; software still needs bones; language for rough direction, visual UI once the space narrows), Zweig (chat handles complex multi-turn tasks well; user messages in bubbles, model replies as open text with room for rich content), Beiser (four results allow less cautious, more diverse output; multi-threaded generation supports divergent exploration).

## 4. Trust and showing the truth

The more access an AI needs (files, actions, accounts, memory), the more trust has to be designed for.

**Checks**
- Is there a lower-risk first step before the AI acts (review the plan, preview the change, write to a draft or sandbox)?
- When the AI claims it did something (saved, sent, edited, remembered), is there a plain UI confirmation that it really happened, with a way to inspect and undo? A model saying "Got it" isn't proof.
- Are irreversible actions confirmed?
- Is there visible feedback (steps, tool results, transcript) where the model is still unreliable, so users can spot when it goes wrong?
- Is that feedback designed to fade where the model becomes reliable, rather than permanent clutter?
- Could checking be handed to the user more simply than automating it? (E.g. show the user the generated app and ask whether it works.)

**Good looks like:** plan mode before edits; a "Memory updated" chip with hover preview, deletion and a link to the source chat; transcripts and tool output while capability is shaky.

**Failures:** silent side effects; claims of action with no evidence; heavy oversight UI on actions the model handles reliably, or none on the risky ones.

**Sources:** Zweig (conventional UI as a grounding, user-controllable source of truth; it also teaches users the capability exists; inspection UI belongs where the model is unreliable, simple wins where it's trusted), Choi (trust has to be built because the access required is high; plan mode and test files as stepping stones; feedback UI for today's failures; most of today's UI should eventually become invisible unless human input is deliberately wanted), Webster (offload validation to the user where that's the simplest path).

## 5. Expectations and discoverability

Users can't see what an AI can do, and a convincing model makes them assume it can do more than it can.

**Checks**
- Blank-box problem: does a first-time user see what's possible? Examples, a feed of real outputs, starter tasks, suggested actions?
- Does the product make its distinctive capabilities discoverable? Every text box is compared to ChatGPT; anything beyond that baseline needs a button, example or prompt to be found.
- Where users assume capabilities that don't exist, does the design catch and redirect that, or would it be cheaper to build the capability?
- Does the design account for users arriving from different tools with different mental models? Familiar-looking surfaces that behave differently need explicit explanation.
- How human does the AI seem (name, avatar, tone, embodiment)? The more human it appears, the more users assume it can do everything a human can.
- Is there a plan for updating users' mental models as capability grows?
- Are early-adopter assumptions (tolerance of setup, jargon, friction) baked in where the target users are mainstream?

**Good looks like:** an examples-first entry point; labelled slots that teach what inputs are possible (while knowing a single instruction box may outgrow them); onboarding that explains the new model of work, not just the buttons.

**Failures:** an empty prompt box with a placeholder only; capabilities hidden in syntax; a human persona that oversells.

**Sources:** Beiser (users must see what the tool can do to believe they can do it; the ChatGPT comparison; tension between one elegant box and labelled affordances), Zweig (blank-input problem was the hardest part of ChatGPT; build what users already expect; human-likeness raises expectations), Wattenberger (users arriving with different baselines were confused by a tool that looks familiar but works differently), Parrott (updating people's mental model of what AI can do is a real challenge), Choi (new audiences need onboarding, trust-building and activation that early adopters didn't).

## 6. Context, memory and personalisation

**Checks**
- Is shared state held in a lasting, inspectable object (workspace, spec, note, profile) rather than only in chat history?
- Memory and personalisation: does the system avoid over-applying context (pulling in irrelevant facts)? Is there a sense of relevance, recency and deliberate forgetting?
- Can users see, edit and delete what's stored, in a way the system tolerates? (Anything users can edit must not depend on a fragile format.)
- Are hard cases considered: "don't remember this", dependent memories, forgetting with an honest gap?
- Does the presentation of stored information match its purpose (fun profile to browse versus plain utility list)?
- For taste or style: can users teach their preferences without having to put them into words? Does the model adapt to the user's taste rather than impose a house taste?

**Good looks like:** spec or workspace as the place to steer; memory with created and last-used timestamps; a plain, editable memory list; preference-by-example.

**Failures:** "since you like anime, here's miso"; state you can only reconstruct by scrolling chat; editable memory that breaks the model when edited.

**Sources:** Zweig (over-application is the most common failure; honest, aggressively forgetful memory; edits must be tolerated; presentation sets positioning), Wattenberger (the workspace, not the chat, as the unit of work; chat history as the only record is like understanding a codebase from commit logs), Parrott (context is central, as with Dia), Beiser (personalisation captures nonverbal taste; the model attunes to the user rather than having taste of its own).

## 7. Model behaviour as a design deliverable

**Checks**
- Is desired behaviour specified, not just the UI? Is there a rubric or set of golden good and bad examples?
- Are there evals for the characteristics the product cares about (e.g. ask one clarifying question rather than hallucinate; concise except when empathy matters)? Do they cover everything that matters, not just one dimension that can be gamed?
- Is sycophancy addressed? Will the AI push back when the user is wrong? Is the task closer to "diagnose a disease" (needs honesty) or "is my baby cute" (needs tact), and is the tone designed accordingly?
- Is there an agreed acceptable failure rate for hard-to-fix behaviours?
- For subjective, value-laden questions, does the response help the user think about what they value, rather than just answer yes or no?

**Good looks like:** behaviour specs with examples; eval sets that act like test coverage and catch regressions on prompt or model changes.

**Failures:** "the model gives you this, design around it"; one-dimensional evals; an assistant that agrees with everything.

**Sources:** Webster (evals as regression coverage; sycophancy is the hardest to evaluate; failure-rate decisions are product decisions), Zweig (turn intuition into a rubric via golden examples and labeller instructions), Beiser (models cater and appease; most AI queries are reflective and value-laden).

## 8. Value and where the AI lives

**Checks**
- Is the value tangible on first use, in the user's own context? Not a promise of future value.
- Does the AI work where the user already works (their app, files, tools, permissions), or does it make them move to a new surface and copy and paste?
- Is output delivered in its native form and place (an email in the mail client, a change in the file) rather than as a chat widget describing it?
- Which kind of value is it: removing a chore, or giving a new ability? Is the first experience designed for that kind?
- Augment or replace: does it take over work users want to do themselves?
- Is the scope focused? Did the design start from one real persona's use case, or from "it can do anything"?
- Are costs (tokens, credits, time) visible where the design makes it easy to do much more work?
- For content sent to other people: does the flow encourage the user to read and edit before sending?

**Good looks like:** the aha moment happens in-place; a clearly scoped first use case; visible usage cost.

**Failures:** a general assistant with no clear job; value that only shows up after setup and learning; AI output that goes out unread.

**Sources:** Choi (work where you work; aha moments come from the AI doing something you'd otherwise do, in place; real pie, not a picture of pie; chore versus new skill; replaced versus augmented; human-to-human messages deserve human review), Wattenberger (start from one persona; token cost becomes visible user pain), Webster (avoid general-purpose unless you have a real edge), Parrott (pair solid basics with one standout AI feature: a reason to care and a reason to stay).

## 9. Control, steering and flow

**Checks**
- Can users steer at the right level of detail? Is there an intermediate artefact (plan, spec, outline, draft set) between a short request and a large output, small enough to read and edit?
- Is the loop tight? Short, frequent steering beats one big handoff followed by a long wait.
- Is there direct manipulation for fine-tuning (sliders, handles, drag) rather than re-prompting for every tweak?
- Can users go beyond the tool's preferred path without hitting invisible walls, even if that produces bad results?
- Does the control fit how the model works? (When one change should ripple through the whole output, describing or pointing may beat dragging one element.)
- Is the user's input respected? Don't silently rewrite or "clean up" input where its exact wording carries meaning.
- Ergonomics for frequent actions: minimal movement, sensible defaults, power features in context menus, no need for users to invent their own filing system.
- Does the experience preserve thinking time, letting users plan and react rather than accept average output? Without steering, output drifts to the mean.
- Does it support both users who want the finished thing and users who want to shape it?

**Sources:** Wattenberger (planning is the work; the spec sits between a short prompt and the full output; tight loops; augment rather than automate), Parrott (keep direct manipulation alongside generation; generated sliders for live tuning), Beiser (no invisible walls; ergonomics; don't sanitise prompts; let the model handle ripple effects), Choi (pie eaters and pie bakers), Zweig (direct manipulation is the ideal "no interface" interface).

## 10. Process signals (for recommendations, not findings)

Use these to shape *how* you recommend fixing things, not as defects in the design itself.

- Prototype with the real model; answer one question at a time and stub the rest (Wattenberger, Zweig, Parrott).
- Ship before it feels comfortable, find the right shape, then polish; don't over-polish patterns likely to be temporary, such as tool-call displays and citation styles (Choi).
- Polish (sizing, clickability, wording) comes last (Beiser).
- Generate many variants with a model and harvest the good parts (Beiser).
- Dogfood: a feature isn't real until you rely on it daily (Parrott, Zweig).
- Talk to users: many short research conversations, synthesised (Parrott); participatory design with users (Mather in Parrott).
- Use cheap, quick prototypes before building the full tool (Parrott).
- Proportions and details that keep feeling right across iterations are worth preserving (Beiser).
- Consider underused materials, such as embeddings for spectrums and similarity (Wattenberger).

<!-- end of redline reference: field-guide -->
