# Musewith: Master Document

Owner: Tracey (handle "BrightMuse"). This is the single source of truth for the project. Every Claude Code session loads this file automatically. Record new decisions here, and say plainly when one reverses an earlier one.

Status: discovery complete, waiting on Tracey's final yes. Next is Phase 1 (section 15).

History: built from a planning handoff dated 2026-11-27 and a discovery session on 2026-11-28. Where this file and older notes disagree, this file wins.

---

## 1. Working with Tracey

- Short rounds, 3 questions or fewer. Recommend an answer and say why.
- Writing style for anything she reads: direct, short sentences, active voice, no em dashes, no semicolons, no filler.
- Flag it plainly when new evidence reverses an earlier decision.
- Complete file replacements, never diffs, when handing her template code.
- Run balance and contrast checks before handing over any skin code. Check every fix in all themes and on every page where the element appears.
- She works repo-only and reviews, commits and merges from anywhere, including her phone. Work goes on branches for her to merge.
- Her skills: advanced HTML, basic CSS, basic to intermediate JS. She does not maintain code alone. A dedicated Claude Code session handles maintenance, so keep the code mainstream and well documented.

## 2. What Musewith is

One hub for everything Tracey gives the play-by-post (PBP) roleplay world. One account works across every section.

| Section | What it is |
| --- | --- |
| Templates | Free post templates, moved here from the Parrish Repository Jcink board |
| Skin Builder | Paid tool. Turns a buyer's brief into an import-ready Jcink skin. |
| Commissions | Order form and queue for Tracey's custom skin work |
| Forum platform (later) | Project Two. A PBP forum host with no-code theming. Launches and tests from this hub. |

Project One funds Project Two and builds an audience of admins who feel Jcink's limits. So the theme engine is platform-neutral. Jcink is the first renderer. Project Two is the second. Skins bought now carry over because their theme spec is stored, not just their output code.

The Parrish Repository Jcink board becomes the private test and beta board. Order: move the templates to Musewith, post a "we've moved" notice for a few weeks, then set the board private.

## 3. Hard constraint: near-zero cost

Tracey has very limited funds. Fixed monthly costs stay as close to $0 as possible. Per-sale fees are fine because sales cover them. Do not add paid services without asking.

Known unavoidable costs:
- Domain `musewith.app`: about $14.20 per year
- Payment fees: a cut of each sale only
- AI calls: fractions of a cent to a few cents per call (section 6)

## 4. Name

**Musewith.** "Muse" is RP slang for a character. Writing your muse with others. Collaboration is the most unique part of PBP writing.

Checks done 2026-11-28: no USPTO marks, no active business found in a web search, `musewith.app` available at $14.20 per year.

Rejected names (do not re-suggest):
- Parrish: Tracey is in Louisiana (parishes), and USPTO is crowded with Parrish marks
- Atelier: implies handmade, risky with an anti-AI audience
- Inkhold: active software DBA of an LLC
- Inkwick: inkwick.app is writing software
- Syntale: registered trademark for a cleaning product
- Comuse: trademarks in classes 35 and 41
- Anything with "tale" (Vantale, Cotale): Tracey dislikes it
- Anything pen-and-ink themed: PBP is digital
- Plait, Thrum, Skein, Quillo, Polyvox, Lorecast: taken in software
- Wordhoard, Threadhouse, Brightwell and other early ideas: not liked

## 5. AI policy

RPers are strongly anti-AI, especially about generated images and writing. Transparency is required.

The AI has one job: read the buyer's brief and mood images, then pick parts and settings from a library a human designed.

The AI never:
- writes code (all code comes from the tested component library)
- writes text (no genre copy, prefix names or guidebook text)
- makes images

Text sources instead:
- Skin name: typed by the buyer
- Prefixes: neutral defaults based on thread status and post type (Open, Closed, Private, Mature). Buyer renames or adds.
- Placeholder copy: Lorem ipsum
- Word suggestions: our own word lists, not AI, and not copied from other generators
- Rules page: a standard rules list Tracey writes herself. Do not copy lists from directories (copyright). Claude must not write it, since that would be AI writing.

The AI disclosure appears on account sign-up, the terms of service, the home page and the Skin Builder. Not on every page.

Confirm Anthropic's current API data-use wording before publishing any claim about training.

## 6. AI models and cost

Current list prices, checked 2026-11-28, per million tokens (input / output):
- Haiku 5.5: $0.10 / $0.50
- Sonnet 5.5: $2 / $10, cached input $0.10
- Opus 5.5: $4 / $20, cached input $0.20

Estimated cost of one full build from a brief (about 20,000 tokens in, 3,000 out):
- Haiku: about 0.4 cents
- Sonnet: about 4 to 7 cents
- Opus: about 8 to 14 cents, possibly 2 to 5 times more because thinking is billed as output

Decisions:
- Sonnet for the full build from a brief
- Haiku for small plain-language tweaks ("make it moodier")
- Opus only for building the library with Claude Code, never at run time
- Beta tests whether Haiku can take over more
- The look never changes after payment, so no different model runs after checkout

Guardrails: verified email, a daily cap on AI builds, a cap on free full builds, then extra builds at $3 each, credited toward purchase. Fine-tune controls make no AI calls.

Rejected: a "base price plus real AI cost" meter. It makes buyers anxious about every tweak, only charges buyers while lookers drive the cost, and the amounts are pennies.

Tracey's experience: Ebon Ash features (Blood Register, jewel scoping) needed Opus. That was freeform engineering. At run time the AI only fills in a spec, a much easier job.

## 7. Preview

Fairness rule: a buyer never pays for a skin they have not truly previewed.

- The preview renders live in the buyer's browser, at no cost to us.
- It is built by the same engine as the paid skin. What they preview is exactly what they get.
- It shows their real colors, fonts, layout and ornaments on sample index, forum, topic, profile and member list pages, in both themes and at phone width.
- Payment only adds the install package: XML files, JS layer, install guide, field sheet, image size guide.

Preview protection:
- Scrambled class names and compiled CSS in the preview. The paid skin uses clean, readable names.
- No Jcink templates, macros or wrapper in the preview. Sample pages only.
- Watermark built into the page styles, not a single removable element.
- Right-click and copy blocked on the preview area only, as a speed bump.
- Do not block dev tools. It is unreliable and hurts accessibility.

Accepted risk: advanced coders could still copy styles. Tracey is fine with that.

## 8. Edits, bug fixes and add-ons

Before purchase: all changes free, within the daily AI cap.

After purchase:
- Free: colors, fonts, sizes, spacing, density, corner style, ornament amount, images, group colors
- Small fee: any layout change (part picks, such as sidebar to footer, post row style, profile style)
- New brief: new skin, full purchase

The theme spec stores tokens (look) and part picks (layout) separately, so the system enforces this by which part of the spec changes.

Bug fixes:
- Library bugs are free for every buyer, fixed once in the library and delivered to all through update notices.
- Covered only for unchanged code. Buyer edits, custom code, other scripts, or field setup that does not match the field sheet go to paid support.
- Maintenance reserve: set aside about 5% of each sale for library fixes.
- The AI never fixes bugs at run time. Tracey and Claude Code fix the library.

Add-ons, all by Tracey, prices to be set:
- Install chat support, about 30 minutes
- Basic install: import XML, set wrapper and groups, place images, verify field mapping
- Full setup: basic, plus profile fields, webpages and guidebook content
- Install access through a temporary admin account the buyer deletes afterward. Cap install slots per week.

## 9. Pricing and policies

Pricing:
- One-time per skin, tiered. Recommended, not final:

| Tier | Includes | Price |
| --- | --- | --- |
| Core | Wrapper, CSS, 12 templates, JS layer, stock page styling, themes, group colors, prefix system, install guide | $69 |
| Core + Posting | Core plus matching posting templates (standard post, letter, wanted ad, tracker post) | $89 |
| Complete | Core + Posting plus webpages (guidebook, rules, claims, member directory), specialty templates, stat/rank system | $119 |

- Build the merchant of record fee and the 5% maintenance reserve into final prices.
- Founding price idea: $59 Core for the first 25 buyers. Their boards become the public gallery.
- Market context: unlimited-sale premades sell for $45 to $80. Custom commissions start around $135 to $150 and take weeks.

Policies:
- License: per buyer, any board where they are root admin. No resale or sharing.
- Refunds: none once code is delivered. Requests only before or at the preview stage.
- Genres: no preset limits. Any niche genre must produce usable output.
- Thread tracker: not offered. No code that depends on scraping Jcink pages. Do not re-ask this.
- Mature boards: no content rules on briefs.
- Reference skins: mood only. Never copy another designer's layout or code.
- Images: buyer uploads their own. Placeholder slots plus a size guide.
- License enforcement: a small credit in the skin footer with the buyer's account ID in a comment.

## 10. Platform rules and conversion

Required before building the generator:
- Read Jcink's terms and rules in full: limits on skins, selling skins, allowed scripts
- Lighter review of ProBoards, Forumotion and self-hosted MyBB
- State in our license whether buyers may convert their skin to another host

This summarizes rules, it is not legal advice. Consider a one-time lawyer review of license and refund terms once there is revenue.

Later feature: a MyBB renderer that builds a MyBB skin from the stored theme spec. Free for past buyers. Same idea as the Project Two renderer.

## 11. Go to market

- Tracey's presence is small: a well-known RPer 7 to 10 years ago, a small network, a Tumblr with a few premades, a Ko-fi page, access to the main RP directories and Discords. Ebon Ash was her first paid skin.
- The free templates are the main way to reach people. Every template page links to the builder and the waitlist.
- Test demand before the main build: a landing page with a plain "how we use AI" note and a waitlist. Post through template users, Tumblr, Discord and directories.
- Waitlist tool: Kit free plan (up to 10,000 subscribers, unlimited forms). One signup form per channel to see which channels work.
- Waitlist benchmarks (vendor blogs and founder polls, not hard data): about 5 to 12% of a waitlist typically buys at an indie launch. It runs near 20% when people get access within a month and drops below 10% after three months. Keep the list warm with regular updates and early beta invites.
- If the idea is scrapped, the library still serves Tracey's custom work.

## 12. Stack

Chosen so future sessions can maintain it. Every piece is mainstream and well documented.

| Piece | Choice | Why |
| --- | --- | --- |
| Language | TypeScript everywhere | Close to the JS Tracey knows. The preview must run in the browser anyway. Project Two reuses it. |
| Site hosting | Cloudflare Pages | Free plan allows commercial use. Tracey knows it. Vercel's free plan bars commercial use. GitHub Pages restricts business sites. |
| Server logic | Cloudflare Workers | Free tier, same provider |
| Database | Cloudflare D1 | Free tier, same provider |
| File storage | Cloudflare R2 | Free tier, same provider |
| Previews | Rendered in the buyer's browser | $0 per preview |
| Per-order checks | Static checks (section 14) | Cheap, run on every order |
| Screenshot checks | Playwright on GitHub Actions at 375, 768 and 1280px, run when the library changes | Free. Per-order screenshots would need a paid server. Testing the parts covers most of the risk. |
| Payments | A merchant of record that handles global sales tax and VAT | Chosen when checkout is built |
| Waitlist | Kit free plan | Section 11 |
| Email | Cloudflare Email Routing: hello@musewith.app forwards to a business Gmail | Free. Sending as that address set up at launch. |
| Domain | musewith.app via Cloudflare Registrar | At cost |

## 13. Skin Builder design

### Architecture

Buyer brief → AI interpreter → theme spec ← fine-tune controls. Theme spec → Jcink renderer (uses the component library) → checks → release to buyer, or Tracey's QA queue for soft flags. Hard fails never ship. The theme spec also feeds the future Project Two renderer and the MyBB renderer.

- **Theme spec:** platform-neutral tokens (color roles per theme, type scale, spacing, radius, density, portrait settings, group color map, prefix map, stat system) plus part picks per template. Stored per skin. This is the core asset and the contract Project Two reuses.
- **Component library:** Foundation ported into parameterized parts. The page shell and high-impact templates (wrapper and header, forum row, post row with mini profile, profile) split into composable parts with modifiers. Lower-impact templates get 2 to 3 variants plus modifiers. Strip anything Ebon Ash-specific. Ebon Ash stays exclusive to its client.
- **Any-genre support:** layouts stay genre-neutral. Icons come from the full Phosphor set so niche genres find matches.

### Buyer flow

1. Account sign-up with verified email
2. Brief: skin name, genre, vibe words, mood images, reference skins (mood only), palette, fonts, light/dark default. Only genre and vibe are required.
3. Board setup: member groups, forum structure, stat/rank system if any, topic prefixes
4. Custom fields: guided form, ACP screenshot read by AI, or recommended field set. Buyer confirms every mapping.
5. Generate: AI turns the brief into a theme spec. The engine renders it.
6. Fine-tune: live controls for colors, fonts, part picks, density, corner style, avatar settings, page shell. Contrast warnings inline. Works on phones, designed for desktop first.
7. Preview: live, watermarked, in the browser (section 7)
8. Choose tier and pay
9. Checks run. Clean skins release at once. Flagged skins go to Tracey's queue.
10. Download: full XML, templates-only XML, install guide PDF, field sheet, image size guide, add-on files
11. Edits: per section 8
12. Updates: library bug fixes trigger a notice and a fresh download

### Package contents (every skin)

- Full skin XML in Jcink's real export schema, plus a templates-only XML (some imports drop templates)
- Board wrapper, master stylesheet on CSS variables, all 12 HTML templates: cat_head, forum_row, subf_head, redirect_row, topic_list_head, topic_row, post_row, mini_profile, profile, memberlist_head, memberlist_row, board_stats
- JS layer for native elements templates can't reach: pagination, postlinks, search bar, mark-as-read, account switcher
- Backing styles for stock pages: UserCP, PMs, search, calendar, shop
- PDF install guide, field setup sheet, image size guide

### Accessibility and mobile (every skin)

- Works on phones without Jcink's mobile mode, whatever the desktop layout
- Sidebars, top bars and multi-column layouts collapse cleanly
- iOS desktop-mode fix: max-device-width alongside max-width
- 12px font floor, computed against the real root font size
- WCAG contrast on every text/background pair in every theme, including group colors, prefix tags and text over images
- Keyboard navigation for toggles, tabs and menus

### Defensive build rules

- `|avatar|` outputs a full img tag. Never put it inside a src attribute.
- Custom fields resolve only in the wrapper (viewer's own values), mini profile, profile and post row.
- Never put raw field or macro output in an HTML attribute. Render to a hidden element and read textContent in JS.
- Field values may contain HTML. Match by contains, not equals.
- Use compareDocumentPosition for native element detection, not sibling-walking.
- UTF-8 characters, not CSS escape sequences.
- Minimal, admin-actionable comments only in shipped files.

### Design space: buyer choices, no house style

No option is a default the buyer has to fight. Ebon Ash choices (alternating posts, portrait overlap, 25 to 30% portrait width, hover dossiers, group color washes) are options, not rules.

| Area | Library must cover |
| --- | --- |
| Page shell | Top bar only, header only, both, left or right sidebar, sidebar plus top bar, full-width or boxed, fixed or scrolling nav |
| Header | None, slim banner, tiny image, full hero, image with overlay text, text only |
| Navigation | Top bar links, sidebar menu, dropdowns, tabbed panels, icon rail |
| Index | Classic rows, cards, grid tiles, tabbed or collapsible categories, several subforum styles |
| Topic list | Table rows, cards, compact list, several prefix styles |
| Post row | Avatar left, right, top or none. Fixed or alternating. Mini profile inline, side column, hover, toggle or collapsed. Signature shown or hidden. |
| Avatar | Small icon to full portrait, any shape, crop and frame |
| Profile | Single page, tabbed, sectioned application, IC/OOC split |
| Member list | Table, cards, grid, filterable |
| Board stats | Full block, compact strip, sidebar widget |
| Themes | Light, dark, both with toggle, extra themes |
| Ornament | None to heavy |
| Density | Compact to spacious |
| Extras | Font size toggle, group-colored names or full group theming, stat/rank system, prefix system. Each optional. |

### Jcink's bounds

- The wrapper controls the whole page shell: any HTML, CSS and JS around the board tag.
- The 12 templates control their own markup. Native elements change only through CSS and JS.
- No server-side queries. Webpage Maker pages are static HTML with macros.
- Nothing that depends on scraping Jcink's own pages.

### Jcink XML schema (confirmed from a real export)

Raw HTML inside item tags, not CDATA, not entity-escaped. Single-quoted name attribute. CRLF line endings in the sample. Do not "fix" this into strict XML.

```
<?xml version="1.0"?>
		<skin>
		<skinname>Skin Name</skinname>
		<templates>
		 <item name='profile'>...raw template content...</item>
		 <item name='post_row'>...</item>
		</templates>
		</skin>
```

Get a fresh full export from the test board before building the generator. Do not fabricate the wrapper, stylesheet or macro sections of the schema. Never guess a macro name or field number.

### Uniqueness

Simulation of 200 skins (100 users, 2 each) on the 4 most visible surfaces:

| Library design | Combinations | Share a full layout (even picks) | Share a full layout (AI favors popular picks) |
| --- | --- | --- | --- |
| 3 whole variants per surface | 81 | 92% | 89% |
| 5 whole variants per surface | 625 | 27% | 64% |
| Composable parts | 14,400 | 1% | 41% |
| Composable parts + anti-repeat rule | 14,400 | about 1% | about 1% |

Required mechanisms:
- Anti-repeat rule: track part usage. When two parts fit a brief equally, the less-used one wins.
- Fingerprint check: compare each new skin's layout and token fingerprint with every sold skin before preview. Too close means re-pick secondary parts.
- Uniqueness promise at checkout: no other buyer gets the same combination.
- Signature ornament: each skin gets an SVG motif set picked from a constrained shape grammar and validated by the checks. The AI picks grammar parameters, it does not draw.
- The library grows on a schedule. Owners get new parts through updates.

## 14. Quality gates

| Check | Type | When |
| --- | --- | --- |
| CSS brace balance, HTML comment nesting | Hard | Every order |
| XML schema match | Hard | Every order |
| Macro whitelist | Hard | Every order |
| Custom field scope (only the 4 valid templates) | Hard | Every order |
| No raw macro or field output in HTML attributes | Hard | Every order |
| Contrast, every pair, every theme (4.5:1 body text) | Hard | Every order |
| 12px computed font floor | Hard | Every order |
| Buyer-typed custom CSS or HTML | Soft | Every order |
| Low-confidence field read from a screenshot | Soft | Every order |
| Text over uploaded images | Soft | Every order |
| Headless render at 375, 768, 1280px | Soft | Library changes (GitHub Actions) |
| Visual diff against last good render | Soft | Library changes (GitHub Actions) |

Hard fails block release. Soft flags go to Tracey's QA queue. A mock Jcink renderer with sample macro output for every template lets skins be checked without a live board.

## 15. Build order

Phase 1 (next):
1. Platform rules review (Jcink in full, others lighter)
2. Landing page and waitlist on Cloudflare Pages with Kit
3. Theme spec schema and Foundation library port

Then:
4. Jcink renderer and checks: spec in, XML package out. Mock renderer, check suite, live preview.
5. Add-on generators: posting templates, webpages, specialty templates, install guide PDF, field sheet, image size guide
6. AI layer: brief to spec, image palette extraction (local fallback when the AI declines an image), reference skins for mood only, ACP screenshot field reader, edit requests to spec changes
7. Hub: accounts, Templates section, Skin Builder wizard and fine-tune controls, tiers, payment, library, edits, QA queue, update notices, Commissions order form
8. Beta: 5 to 10 real boards. Import each into the test board. Fix the library, not the outputs.

## 16. The Jcink test board

Test board: parrishrepository.jcink.net. Tracey has ACP access.

Use it for:
- Capturing real Jcink page output for every template, native element and stock page. The mock renderer and the preview copy this, so previews match real Jcink.
- Capturing realistic sample content for previews
- Testing every library release before buyers see it
- A fresh Foundation export
- Beta installs

Do not use it for live per-buyer previews. Jcink has no admin API, scripting the ACP is fragile and may break Jcink's rules, and it would expose previews publicly.

## 17. References

- jcink-skin-builder skill: platform reference, native element JS patterns, pitfalls, verify_balance.py, contrast_check.py. Its rp-forum-design.md reflects one client's choices. Treat those as options, not defaults.
- Jcink macro docs: jcink.com/wiki/jfh-html-templates and jcink.com/wiki/member_legend
- Original plan doc (Nov 27 planning session): https://claude.ai/artifact/NYg7WzXHyZh2WLBZYVHNaL

## 18. Open items

- Waitlist signup goal that would justify the full build
- Merchant of record choice (check current fees)
- Whether Tracey wants a separate tool for her own commissions beyond the order form
- Final prices for tiers, layout-change fee and add-ons
- Founding-buyer offer details and support channel (likely Discord)
