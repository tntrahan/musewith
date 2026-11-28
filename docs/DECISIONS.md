# Musewith: Decisions Log

Owner: Tracey (handle "Bright"). Started 2026-11-28 from a discovery session in Claude Code.

This file is the source of truth. It overrides `docs/handoff-2026-11-27.md` wherever they disagree. The handoff is kept for background, research and the quality requirements, which still apply unless changed here.

Status: discovery complete. Waiting on Tracey's final yes to this summary before building.

---

## 1. What Musewith is

One hub for everything Tracey gives the play-by-post (PBP) roleplay world.

| Section | What it is |
| --- | --- |
| Templates | Free post templates. Moved here from the Parrish Repository Jcink board. |
| Skin Builder | Paid tool. Turns a buyer's brief into an import-ready Jcink skin. |
| Commissions | Order form and queue for Tracey's custom skin work. |
| Forum platform (later) | Project Two. A PBP forum host with no-code theming. Launches from this hub. |

One account works across every section.

The Parrish Repository Jcink board becomes the private test and beta board after the templates move. Order: move templates, post a "we've moved" notice for a few weeks, then set the board private.

## 2. Hard constraint: near-zero cost

Tracey has very limited funds. Fixed monthly costs must stay as close to $0 as possible. Per-sale fees are fine because sales cover them.

This reversed the handoff's estimate of $60 to $85 per month.

Known unavoidable costs:
- Domain `musewith.app`: about $14.20 per year
- Payment fees: a cut of each sale only
- AI calls: fractions of a cent per call (see section 5)

## 3. Name

Musewith. "Muse" is RP slang for a character. Writing your muse with others.

Checks done 2026-11-28:
- USPTO: no marks found
- Web search: no active business using the name
- Domain: `musewith.app` available at $14.20 per year

Rejected names and why (do not re-suggest):
- Parrish: Tracey lives in Louisiana (parishes), and USPTO is crowded with Parrish marks
- Atelier: implies handmade, risky with an anti-AI audience
- Inkhold: active software DBA of an LLC (inkhold.net)
- Inkwick: inkwick.app is writing software
- Syntale: registered trademark (cleaning product)
- Comuse: trademarks in classes 35 and 41
- Vantale, Cotale, anything with "tale": Tracey dislikes "tale"
- Plait, Thrum, Skein, Quillo, Polyvox, Lorecast: taken in software
- Wordhoard, Threadhouse, Brightwell and other early ideas: Tracey did not like them

## 4. AI policy

RPers are strongly anti-AI, especially about generated images and writing. Transparency is required.

The AI has one job: read the buyer's brief and mood images, then pick parts and settings from a library a human designed.

The AI never:
- writes code (all code comes from the tested component library)
- writes text (no genre copy, no prefix names, no guidebook text)
- makes images

Text sources instead:
- Skin name: typed by the buyer
- Prefixes: neutral defaults based on thread status and post type (Open, Closed, Private, Mature). Buyer renames or adds.
- Placeholder copy: Lorem ipsum
- Word suggestions: our own word lists, not AI, and not copied from other generators
- Rules page: a standard rules list Tracey writes herself. Do not copy lists from directories (copyright). Claude must not write it (that would be AI writing).

Where the AI disclosure appears: account sign-up, terms of service, home page, and the Skin Builder. Not on every page.

Confirm Anthropic's current API data-use wording before publishing any claim about training.

This reversed the handoff: AI no longer writes genre content into slots.

## 5. AI models and cost

Current list prices, checked 2026-11-28 (per million tokens, input / output):
- Haiku 5.5: $0.10 / $0.50
- Sonnet 5.5: $2 / $10, cached input $0.10
- Opus 5.5: $4 / $20, cached input $0.20

Estimated cost of one full build from a brief (about 20,000 tokens in, 3,000 out):
- Haiku: about 0.4 cents
- Sonnet: about 4 to 7 cents
- Opus: about 8 to 14 cents, possibly 2 to 5 times more because thinking is billed as output

Decision:
- Sonnet for the full build from a brief
- Haiku for small plain-language tweaks ("make it moodier")
- Opus only for building the library with Claude Code, never at run time
- Beta tests whether Haiku can take over more

Guardrails: verified email, daily cap on AI builds, a cap on free full builds, then extra builds at $3 each, credited toward purchase. Fine-tune controls make no AI calls.

Rejected: a "base price + real AI cost" meter. It makes buyers anxious about every tweak, only charges buyers while lookers drive the cost, and the amounts are pennies.

This reversed the handoff: no more "Haiku for previews, Sonnet after checkout." The look must not change after payment.

## 6. Preview

Fairness rule from Tracey: a buyer never pays for a skin they have not truly previewed.

- The preview renders live in the buyer's browser. It costs us nothing.
- It is built by the same engine as the paid skin. What they preview is exactly what they get.
- It shows their real colors, fonts, layout and ornaments on sample index, forum, topic, profile and member list pages. Both themes. Phone width too.
- Payment only adds the install package: XML files, JS layer, install guide, field sheet, image size guide.

Preview protection:
- Scrambled class names and compiled CSS in the preview. The paid skin uses clean, readable names.
- No Jcink templates, macros or wrapper in the preview. Sample pages only.
- Watermark built into the page styles, not a single removable element.
- Right-click and copy blocked on the preview area only, as a speed bump.
- Do not block dev tools. It is unreliable and hurts accessibility.

Accepted risk: advanced coders could still copy styles. Tracey is fine with that.

This reversed the handoff: "watermarked images only, no live demo."

## 7. Edits, revisions and bug fixes

Before purchase: all changes free, within the daily AI cap.

After purchase:
- Free: colors, fonts, sizes, spacing, density, corner style, ornament amount, images, group colors
- Small fee: any layout change (part picks, such as sidebar to footer, post row style, profile style)
- New brief: new skin, full purchase

The theme spec stores tokens (look) and part picks (layout) separately, so this rule is enforced by which part of the spec changes.

Bug fixes:
- Library bugs are free for every buyer. Fixed once in the library, delivered to all through update notices.
- Covered only for unchanged code. Buyer edits, custom code, other scripts or field setup that does not match the field sheet go to paid support.
- Maintenance reserve: set aside about 5% of each sale for library fixes.
- The AI never fixes bugs at run time. Fixes are done by Tracey and Claude Code in the library.

Add-ons:
- Install chat support, about 30 minutes, by Tracey (new)
- Basic install and full setup by Tracey (from the handoff)
- Prices to be set later

This reversed the handoff: "1 to 2 free revisions" and "extra revision $9."

## 8. Platform rules and conversion

Required before building the generator:
- Read Jcink's terms and rules in full: limits on skins, selling skins, allowed scripts
- Lighter review of ProBoards, Forumotion and self-hosted MyBB
- State in our license whether buyers may convert their skin to another host (currently silent)

This summarizes rules, it is not legal advice. Consider a one-time lawyer review of license and refund terms once there is revenue.

Later feature: a MyBB renderer that builds a MyBB skin from the stored theme spec. Free for past buyers. Same idea as the Project Two renderer. Better than converting code.

## 9. Go to market

- Tracey's presence is small: a former well-known RPer (7 to 10 years ago), a small network, a Tumblr with a few premades, a Ko-fi page, access to the main RP directories and Discords. Ebon Ash was her first paid skin.
- The free templates are the main way to reach people. Every template page links to the builder and waitlist.
- Test demand before the main build: landing page with a plain "how we use AI" note and a waitlist. Post through template users, Tumblr, Discord and directories.
- Waitlist tool: Kit, free plan (up to 10,000 subscribers, unlimited forms). One signup form per channel to see which channels work.
- Research on the gap between advertising and launch is handed to a separate non-code session.
- If the idea is scrapped, the library still serves Tracey's custom work.

## 10. Stack

Chosen so future sessions can maintain it. Every piece is mainstream and well documented.

| Piece | Choice | Why |
| --- | --- | --- |
| Language | TypeScript everywhere | Close to the JS Tracey knows. The preview must run in the browser anyway. Project Two reuses it. |
| Site hosting | Cloudflare Pages | Free plan allows commercial use. Tracey knows it. Vercel's free plan bars commercial use. GitHub Pages restricts business sites. |
| Server logic | Cloudflare Workers | Free tier, same provider |
| Database | Cloudflare D1 | Free tier, same provider |
| File storage | Cloudflare R2 | Free tier, same provider |
| Previews | Rendered in the buyer's browser | $0 per preview |
| Per-order checks | Static checks (balance, schema, contrast, font floor, macro whitelist, field scope, attribute safety) | Cheap, run on every order |
| Screenshot checks | Playwright on GitHub Actions at 375, 768, 1280px, run when the library changes | Free. Per-order screenshots would need a paid server. Testing the parts covers most of the risk. |
| Payments | A merchant of record (handles global sales tax and VAT) | Chosen when checkout is built. Its fee goes into pricing. |
| Waitlist | Kit free plan | See section 9 |
| Email | Cloudflare Email Routing for hello@musewith.app to a business Gmail | Free. Sending as that address set up at launch. |
| Domain | musewith.app via Cloudflare Registrar | At cost |

This reversed the handoff: per-order headless renders become library-time checks.

## 11. Decisions from the handoff still in force

- Generation engine: tested component library plus design tokens. No freeform code per order.
- Base code: Foundation skin. Ebon Ash stays exclusive to its client. Do not reuse its design.
- Delivery: XML download plus install guide. Buyer imports through Jcink ACP.
- Pricing: one-time per skin, tiered. Recommended Core $69, Core + Posting $89, Complete $119 (not final). Merchant of record fee and maintenance reserve to be built in. Revision counts per tier no longer apply.
- Custom fields: guided form, ACP screenshot read by AI, or recommended field set. Buyer confirms every mapping.
- Reference skins: mood only. Never copy another designer's layout or code.
- Images: buyer uploads their own.
- Builder UX: AI builds from the brief, buyer fine-tunes with live controls. Builder works on phones. Fine-tuning designed for desktop first.
- Accounts: yes.
- Launch scope: all tiers at launch.
- License: per buyer, any board where they are root admin. No resale or sharing.
- Refunds: none once code is delivered.
- Genres: no preset limits.
- Thread tracker: not offered. No code that depends on scraping Jcink pages.
- Mature boards: no content rules on briefs.
- Uniqueness: composable parts, anti-repeat rule, fingerprint check, signature SVG ornament from a shape grammar.
- Theme spec is platform-neutral. Jcink is the first renderer.
- Quality requirements, Jcink bounds and XML schema notes: see handoff sections 4, 6 and 11.

## 12. The Jcink test board

Use it for:
- Capturing real Jcink page output for every template, native element and stock page. The mock renderer and the preview copy this, so previews match real Jcink.
- Capturing realistic sample content for previews
- Testing every library release before buyers see it
- A fresh Foundation export
- Beta installs

Do not use it for live per-buyer previews. Jcink has no admin API, scripting the ACP is fragile and may break Jcink's rules, and it would expose previews publicly.

## 13. Phase 1 (next)

1. Platform rules review (Jcink in full, others lighter)
2. Landing page and waitlist on Cloudflare Pages with Kit
3. Theme spec schema and Foundation library port

## 14. Open items

- Waitlist signup goal that would justify the full build (suggested about 50)
- Merchant of record choice (check current fees)
- Whether Tracey wants a separate tool for her own commissions beyond the order form
- Final prices for tiers, layout-change fee and add-ons
- Founding-buyer offer details and support channel (likely Discord)

## 15. Working with Tracey

- Short rounds, 3 questions or fewer. Recommend an answer and say why.
- Complete file replacements, never diffs, when handing her template code
- Run balance and contrast checks before handing over any skin code
- Writing style for anything she reads: direct, short sentences, active voice, no em dashes, no semicolons, no filler
- Flag it plainly when new evidence reverses an earlier decision
- She works repo-only and reviews, commits and merges from anywhere, including her phone
