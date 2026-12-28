# Musewith: Master Document

Owner: Tracey (handle "BrightMuse"). This is the single source of truth for the project. Every Claude Code session loads this file automatically. Record new decisions here, and say plainly when one reverses an earlier one.

Status: discovery approved 2026-11-28. Platform rules review done (section 10). Build started 2026-11-29: no cap, full release as fast as possible (section 15).

History: built from a planning handoff dated 2026-11-27 and a discovery session on 2026-11-28. Where this file and older notes disagree, this file wins.

---

## 1. Working with Tracey

- `ROADMAP.md` is the to-do list: what is done, what is ▶ NOW, and what Tracey can do meanwhile. Update it every session. Check items off, move ▶ NOW, and park side ideas under Parked ideas instead of chasing them. Tracey asked for this because she tends to hyperfocus and lose track of what comes next. When she drifts, point her back to ▶ NOW and her meanwhile list, kindly.
- Short rounds, 3 questions or fewer. Recommend an answer and say why.
- Writing style for anything she reads: direct, short sentences, active voice, no em dashes, no semicolons, no filler.
- Flag it plainly when new evidence reverses an earlier decision.
- Check site pages, free templates and library parts against `reference/notes/ai-red-flags.md` (what people say marks design as AI-made, from a Reddit thread Tracey shared 2026-12-04) before handing them over. `src/test/redflags.test.ts` fails on a thick stripe down one side of a rounded box in any stylesheet (2026-12-07, after a builder tip box slipped through).
- Complete file replacements, never diffs, when handing her template code.
- Gallery runs while working: shoot only the skins and pages the change touches, for example `npx tsx scripts/gallery.ts library/specs/post-dossier.json --pages topic --out <scratchpad>` (Tracey, 2026-12-04: extra screenshots waste her tokens). Run the full gallery once before publishing it.
- No gallery images for Tracey (Tracey, 2026-12-05): the builder is live, so she tests there. Do not shoot local gallery images or republish the gallery artifact. CI still runs the gallery as an automated check, and its pass counts as the gallery check before a merge. This reverses "run the full gallery once before publishing it" and the gallery republish steps in section 12.
- Testing checklist: https://claude.ai/artifact/7mnoU8MRDV4xWfxqTqVSia (MuseWith Test List). Paused (Tracey, 2026-12-10, to save usage): do not update it until she asks again. When it resumes, keep item ids stable so her ticks carry over.
- Run balance and contrast checks before handing over any skin code. Check every fix in all themes and on every page where the element appears.
- She works repo-only and reviews, commits and merges from anywhere, including her phone.
- Branches (decided 2026-11-29, because too many branches confused her): only two. `main` holds what Tracey approved. `dev` is the single working branch: all Claude work goes there, and every test skin she downloads comes from `dev`. When she approves, merge `dev` into `main` and keep working on `dev`. Never create other branches, unless Tracey asks for one (2026-12-09: she asked for a branch to ship the affiliates work to `main` alone, while another session's changes sat on `dev`). Keep the "Where things are" box at the top of `ROADMAP.md` current.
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

**MuseWith**, with a capital W (Tracey, 2026-11-29: more visually striking). This reverses the earlier "Musewith" spelling. Use MuseWith in everything users see. The domain stays lowercase: musewith.app. "Muse" is RP slang for a character. Writing your muse with others. Collaboration is the most unique part of PBP writing.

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
- Prefixes: neutral defaults based on thread status and post type (Open, Closed, Private). Buyer renames or adds. A "Mature" prefix is offered only when the buyer says the board will have mature content (Tracey, 2026-12-06). This reverses "only when the buyer says the board is Jcink Premium": a Premium plan can lapse after the sale, and the plan never changed how a skin handles ads, since every skin keeps room for them (section 10).
- Placeholder copy: Lorem ipsum
- Word suggestions: our own word lists, not AI, and not copied from other generators
- Rules page: a standard rules list Tracey writes herself. Do not copy lists from directories (copyright). Claude must not write it, since that would be AI writing.

The AI disclosure appears on account sign-up, the terms of service, the home page and the Skin Builder. Not on every page.

Home page note: Tracey's own words, approved 2026-11-29, live on musewith.app under "How Musewith uses AI." Honesty rule for every disclosure: the library code is written with Claude Code under Tracey's design, direction, review and testing. Never claim a human wrote the library code. "Designed and personally tested" is accurate.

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
- Free: colors, fonts, sizes, spacing, density, corner style, ornament amount and spots, images, group colors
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

Commissions page (Tracey, 2026-12-04): offer custom post template requests at $10 with a 48 hour turnaround.

Custom Templates (Tracey, 2026-12-06): free templates edited inside the Skin Builder. Pieces can move, swap, be added or deleted, and frame shapes can change. $5 as an add-on to a skin the buyer is building or already bought, $8 for the template code alone. Shape changes stay paid: Free Lite Edits (section 12) only changes frame sizes. No AI writes or changes template code or text here either (section 5).

Template maker and shapes (Tracey, 2026-12-10): the Custom Templates builder also gets a blank page creator. The buyer adds boxes and fills them from a drawer of pieces sorted by template type, but every piece may drop anywhere, so one page can mix kinds (a member list that is also the face claim and occupation list). Both the template maker and the Skin Builder get a robust custom shape creator: blank shapes the buyer draws and adjusts, then styles. Plan: `docs/template-maker-plan.md`, approved 2026-12-10. Shape creator first. The template maker releases on its own, ahead of the full Skin Builder. Blank pages start as Post or Page. List entries are typed or pasted by the buyer. A MuseWith script to automate member lists and face claims comes at the end of the project. First version built 2026-12-10: musewith.app/templates/maker/ (noindex, not linked until Tracey says so. 2026-12-20: not before Stripe is set up. Another agent linked and indexed it that day without her go, and it was undone before the merge). Member lists (Tracey, 2026-12-27): a page's one list box prints as Jcink's two member list parts (Member List Headers and Member List Row), so cards fill from each member, with member pictures inside one frame PNG and custom profile fields ticked on content pieces. A checkbox on that list turns it into a typed list that prints every entry, for lists not about members. Links (Tracey, 2026-12-28): the home page and the Skin Builder info page link to the maker. Nothing public links to the live Skin Builder tool (`/skin-builder/preview/`) until it is complete. The info page keeps its tab, footer and home links. Price (Tracey, 2026-12-28): the template maker is never free. It is a standalone paid tool, $5 per template. Later, with a Skin Builder purchase, it is an add-on at a reduced price (about $2 per template). This reverses the Custom Templates prices ($5 add-on, $8 code alone) for the maker, and the "made with MuseWith" credit on free use. Stripe Managed Payments is on. Checkout (built 2026-12-28 on `dev`): Get the code saves the template, `/api/made/<id>/code` prints it on the server only when `made_purchases` has it, `/api/made/<id>/checkout` starts Stripe Checkout (`managed_payments[enabled]`, price from `TEMPLATE_PRICE` less the member's discount, owner free), `/api/stripe/webhook` records payments. A paid template stays unlocked through later edits. Credit (Tracey, 2026-12-28): the "made with MuseWith" credit stays on by default. Taking it off adds $1 (`NO_CREDIT_PRICE`, spec `noCredit`), so $6, or $1 more for a template bought with the credit. `made_purchases.no_credit` records it. Sandbox product `prod_VtHD5QVGbUKOjp` (tax code `txcd_10505001`) took a $5 Managed Payments session on 2026-12-28. Tracey's setup steps: `reference/setup/stripe.md`. Every shape (drawn and plain, in both tools) has outline styles (solid, dashed, dotted, double, dash length, strength) and turns all the way round (Tracey, 2026-12-10). Shaped boxes in the Skin Builder turn but have no outline yet. `src/maker/`, details in the plan. Keep testing lean (Tracey, 2026-12-10, near her weekly limit): run only the tests and scenarios a change touches, and the full suites once before a merge. CI gates merges (Tracey, 2026-12-13): before merging `dev` into `main`, check that the Library checks run on GitHub (`gh run list --branch dev`) is green for the latest `dev` push. Do not run the full suites locally. This reverses "the full suites once before a merge" for local runs. A red run is found and fixed before the merge.

## 9. Pricing and policies

Pricing:
- Price ramp (Tracey, 2026-12-03): beta testers pay an introductory $25 per skin, to test the tool with the basic library. The price rises to $65 once there is more to offer, then keeps rising as the buyer choices grow. This reverses the starting prices in the tier table below, which stays only as a guide to tier contents.
- One-time per skin, tiered. Earlier recommendation, superseded by the price ramp above:

| Tier | Includes | Price |
| --- | --- | --- |
| Core | Wrapper, CSS, 12 templates, JS layer, stock page styling, themes, group colors, prefix system, install guide | $69 |
| Core + Posting | Core plus matching posting templates (standard post, letter, wanted ad, tracker post) | $89 |
| Complete | Core + Posting plus webpages (guidebook, rules, claims, member directory), specialty templates, stat/rank system | $119 |

- Launch with Core and Core + Posting. Complete ships about 4 weeks after launch (decided 2026-11-29). This reverses "all tiers at launch."
- Build the merchant of record fee and the 5% maintenance reserve into final prices.
- Founding price idea: $59 Core for the first 25 buyers. Their boards become the public gallery. Revisit against the price ramp above.
- Market context: unlimited-sale premades sell for $45 to $80. Custom commissions start around $135 to $150 and take weeks.

Policies:
- License: per buyer, any board where they are root admin. No resale or sharing.
- Refunds: none once code is delivered. Requests only before or at the preview stage.
- Genres: no preset limits. Any niche genre must produce usable output.
- Thread tracker: not offered. No code that depends on scraping Jcink pages. Do not re-ask this.
- Mature boards: no content rules on briefs.
- Reference skins: mood only. Never copy another designer's layout or code.
- Images: buyer uploads their own. Placeholder slots plus a size guide.
- License enforcement: a small credit in the skin footer with the buyer's account ID in a comment. The credit reads "Designed by <buyer name>. Created with MuseWith", with MuseWith linking to the Skin Builder (Tracey, 2026-12-08). The buyer types the name. It stays a plain credit, not an ad (section 10). This changes the credit's wording, which was not set before.

## 10. Platform rules

Reviewed 2026-11-28. This summarizes rules, it is not legal advice. Consider a one-time lawyer review of license and refund terms once there is revenue. Jcink can change its terms at any time without notice, so re-read them before every library release and at least every 3 months.

### Jcink sources read

- Terms of Service (Free): jcink.com/index.php?p=jfh_terms
- Terms of Service (Premium): jcink.com/index.php?p=jfh_terms_premium
- Terms of Sale (Premium): jcink.com/index.php?p=jfh_terms_of_sale
- Premium page, report abuse page, DMCA page, privacy policies
- Wiki: faq-tos, faq-ads, jfh-premium-service, jfb-skinning, jfb-skinning-board-wrappers, jfb-skinning-board-wrappers-advanced, jfb-skinning-importing-exporting, skinning-tips, third-party-image-hosting-for-jcink, mobile-mode
- Not read: the Community Forum Guide and IRC rules on forum.jcink.com. That forum shows a human verification check to automated readers. These rules cover Jcink's own support forum, so they only matter if we post or promote there. Read them by hand before doing that.

### What Jcink's terms say about skins

Selling skins is not addressed. Skins are sold off-Jcink, on our own site, so the terms do not restrict it. Skinning itself is encouraged: the wiki says full HTML, CSS and JavaScript are permitted in board wrappers.

The rules that limit what a skin may do:

| Rule (source) | What it means for every skin |
| --- | --- |
| Do not move, hide, cover, alter or resize Jcink's ads (Free ToS III.h, faq-ads). Ads are inside `<% BOARD HEADER %>`. | Keep `<% BOARD HEADER %>` in the wrapper. Never target the ad container with CSS or JS. Page shells, sidebars, fixed bars and overlays must not cover, clip, shrink or reposition the ad. Most buyers run Premium (no ads), but every skin must still look right and stay usable with the ads showing. Test every part in both states: ads on and ads off. |
| Do not remove or interfere with Jcink's ToS agreements or copyright notices (Free and Premium ToS III.f / III.c). The notice comes from `<% COPYRIGHT %>`. | Keep `<% COPYRIGHT %>` in every wrapper, on free and premium boards. It must stay visible and readable: never hidden, off-screen, tiny, or the same color as its background. |
| No heavy CPU use or "highly active scripts" (Free ToS IV). | The JS layer must not poll the server, fetch pages in loops, or make repeated requests. Matches our no-scraping rule. |
| No contextual ads like AdSense on free boards. Own paid ads only on Premium (Free ToS III.c, premium page). | Skins never include ads. The footer credit is a plain credit, not an ad. Do not advertise Musewith's paid offers on a free Jcink board, including the test board. |
| Free boards are not file storage (Free ToS III.e). Free boards get 500MB in the File Manager. | The image size guide recommends uploading skin images to the board's File Manager, which Jcink recommends, and lists Jcink's approved third-party hosts. |
| Free boards allow content up to PG-13. Mature content only on Premium, with age controls (faq-tos, Premium ToS). | Our sample preview content and gallery stay PG-13. Default prefixes leave out "Mature" unless the board is Premium, since a mature section on a free board is a violation and an aggravating factor in reports. |
| Celebrity photos used as face claims are a copyright grey area (faq-tos). | Preview sample content never uses celebrity photos. Use our own placeholder art or properly licensed images. |
| No infringement of copyright or trademarks (Free ToS II.i). | Matches our "reference skins are mood only" rule. Fonts and icons must have licenses that allow this use (Google Fonts and Phosphor do). |
| Content stored on Jcink is licensed to Jcink (Free ToS V): non-exclusive, perpetual, can use, modify and distribute. | Any skin a buyer installs grants Jcink this license. Unavoidable. Our license must not promise buyers otherwise. |
| Boards inactive for 60 days may be removed (Free ToS VIII). Jcink can terminate any board at any time for any reason. | Log in to the test board at least monthly. Keep every capture from the board in this repo, never only on the board. |
| Users must be 13 or older (Free ToS III.g). | Musewith accounts also require 13+. Under 18 needs a parent for purchases, matching Jcink's Terms of Sale. |
| Disputes under Missouri law, US (Free ToS X). | No action needed. Noted for the lawyer review. |

### Test board facts

- parrishrepository.jcink.net is a free board. It shows Jcink's Google ads, so it is the right place to check ad safety.
- On phones, a free board's ads don't render with a desktop skin. They leave a blank space because the ad is too large and not scaled. Known Jcink bug, outside our control (Tracey, 2026-11-29). Check ad safety at phone width in the mock and on desktop.
- It loads for automated tools with no verification check, so page captures for the mock renderer can be scripted. Keep those captures light (a handful of pages per run) to respect the server-load rule.
- Jcink's default wrapper loads jQuery 3.7.1 from files.jcink.net. Do not assume it is present in a buyer's wrapper. Our skins include what they need.
- The wiki documents the export XML as having `<skinname>`, `<date>`, `<stylesheet>`, `<wrappers>` and `<macros>` sections. The handoff's real export showed `<templates>` too. Still get a fresh full export before building the generator, and match it exactly.

### Other hosts (lighter review)

All three follow the same pattern as Jcink: never hide, move or alter the host's ads, keep required copyright and legal footers, own ads only on paid tiers, and no heavy server load.

- **Forumotion** (forumotion.com/terms-of-service): removing, hiding or making unreadable the mandatory notices, copyrights or ads is "strictly prohibited" except through their paid credits. Users must hold the rights to any code they publish.
- **ProBoards** (proboards.com/tos, from search results, the site blocked direct reading): ads cannot be moved or altered. Legal footer links cannot be removed. Own ads only when paying for ad-free. Staff allowed a plugin that moved the forum below the ads because the ads were not targeted.
- **MyBB** (mybb.com/about/license): self-hosted software under the LGPL v3. No hosted ads. Before building the MyBB renderer, check whether themes built on MyBB's default templates fall under the LGPL, which forbids adding restrictions like "no resale." Build MyBB templates from our own spec, not by modifying MyBB's defaults, to keep our license clean.

### Conversion and our license

- The Jcink wiki warns users to convert only skins they are permitted to convert. So our license must say it plainly.
- License (approved 2026-11-28): buyers may use and convert their skin for any board they are root admin of, on any host. No resale or sharing.
- Later feature: a MyBB renderer that builds a MyBB skin from the stored theme spec. Free for past buyers. Same idea as the Project Two renderer.

## 11. Go to market

- Tracey's presence is small: a well-known RPer 7 to 10 years ago, a small network, a Tumblr with a few premades, a Ko-fi page, access to the main RP directories and Discords. Ebon Ash was her first paid skin.
- The free templates are the main way to reach people. Every template page links to the builder and the waitlist.
- Build first, promote later (decided 2026-11-29). This reverses "test demand before the main build." The reason: Tracey's rule is that a waitlist runs no longer than 8 weeks before people get access, and the build takes about 15 weeks.
  - A quiet landing page goes up in weeks 1 to 3, with a plain "how we use AI" note and a waitlist. It is linked from the template pages but not promoted. Signups that arrive on their own are an honest early signal.
  - Promotion through Tumblr, Discord and directories starts when beta starts, about week 8, so launch lands about 8 weeks later.
- Free beta skins: Tracey releases up to 3 beta results as free-to-use skins on RPG-Directory and Tumblr to build traction. Each carries the Musewith footer credit. Their fingerprints count against every paid skin under the uniqueness rule (section 13). Check RPG-Directory's rules on posting resources that link to a paid product before posting.
- Waitlist tool: Kit free plan (up to 10,000 subscribers, unlimited forms). One waitlist form for the whole site, home page and templates pages alike (Tracey, 2026-12-04). This reverses "one signup form per channel." Accounts are the waitlist now (Tracey, 2026-12-04): joining MuseWith with Discord or Google puts a person on it. This reverses "accounts replace the waitlist at launch." Kit stays only as the email-only way in, linked from the join pages. Cloudflare Web Analytics (set up automatically, no snippet in the pages) shows which pages people visit.
- Signup goals (decided 2026-11-28): about 50 signups is the early signal that the AI message does not scare people off, so keep building the library. About 250 is the launch goal, enough to fill the 25 founding-buyer spots.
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
| File storage | Cloudflare R2 | Free tier, same provider. Also the archive of every sold skin (decided 2026-12-03, below). |
| Previews | Rendered in the buyer's browser | $0 per preview |
| Per-order checks | Static checks (section 14) | Cheap, run on every order |
| Screenshot checks | Playwright on GitHub Actions at 375, 768 and 1280px, run when the library changes | Free. Per-order screenshots would need a paid server. Testing the parts covers most of the risk. |
| Payments | Stripe Managed Payments (Stripe as merchant of record) | Tracey knows Stripe. Handles global sales tax and VAT. Standard Stripe fees plus 3.5%, no monthly cost. Lemon Squeezy stopped new sign-ups and shuts down 2027-03-31. Decided 2026-11-29. |
| Accounts | Discord and Google login (OAuth), sessions in D1 | Free. Verified emails with no email-sending service and no passwords to store. Decided 2026-12-04. |
| Waitlist | MuseWith accounts, Kit as the email-only fallback | Section 11 |
| Email | Cloudflare Email Routing: hello@musewith.app forwards to a business Gmail | Free. Sending as that address set up at launch. |
| Domain | musewith.app via Cloudflare Registrar | At cost |

### Archive of sold skins (Tracey, 2026-12-03)

Every purchase is kept so Tracey can always pull up exactly what a buyer received:
- The theme spec goes in D1 with the order (buyer account, tier, date, library version).
- The exact delivered files (full XML, templates-only XML, install guide, field sheet, image size guide) go in R2 under `orders/<order id>/`, written once and never changed. Rebuilding from the spec is not enough, because the library changes after the sale.
- Cost: R2's free tier stores 10 GB with no download fees. A package is about 300 KB, so roughly 30,000 sales fit free. Past that, storage is about $0.015 per GB a month.
- Each edit or update download saves a new numbered copy beside the original.
- Built with checkout in Phase 4.

### Code map

- `src/spec/schema.ts`: the theme spec (tokens and part picks), validated with zod
- `src/color/color.ts`: color math (WCAG contrast, CIELAB distance)
- `src/checks/`: per-order checks (CSS braces, HTML comment nesting, contrast, font floor, Mature prefix soft flag, macro whitelist, custom field scope, attribute safety, required Jcink pieces, banned scripts, ad safety, and the copyright notice in `copyright.ts`: readable in every theme on the page panel, hard over plain and gradient backgrounds and soft over a photo, never hidden, faded, moved or shrunk below Jcink's 7.5pt, 2026-12-09). Notice size (Tracey, 2026-12-09): Jcink's size by default, and buyers may pick Larger (12px) or Largest (14px) in Fonts and sizes, `tokens.typography.copyrightSize` (`COPYRIGHT_SIZES` in `src/spec/sections.ts`), a look setting. Never smaller
- `src/render/`: the Jcink renderer (`jcink.ts`), the token-to-CSS generator (`tokens.ts`) and the library placeholder language (`template.ts`, documented at its top)
- `src/jcink/xml.ts`: reads and writes Jcink skin XML, matched byte for byte to real exports. `buildTemplatesXml` writes the templates-only file in the frame of Jcink's own default templates file.
- `src/render/package.ts` (2026-12-09): the download package, `buildPackage(spec)`: `skin.xml`, `skin-templates-only.xml`, `install-guide.html` (only Admin CP places named in Jcink's wiki, a test checks), `field-sheet.html` and `image-guide.html` (from the picked parts' `images` in `part.json`, plus the background photo). Plain pages, no scripts. `npx tsx scripts/build-package.ts <spec.json> <out dir>` writes one and refuses a skin with a hard issue. Checkout and the R2 archive use it in Phase 4.
- `src/mock/`: the mock Jcink renderer. `capture-skin.ts` builds a skin that labels every macro's value. `assemble.ts` rebuilds a captured page with any library skin. The main sample topic (`topic.html`) is a real 4-post thread from the test board (topic 27, captured 2026-12-05 at Tracey's pick). Older one-post captures (`topic-2.html`) still get help: `readCapture` adds two Lorem ipsum replies to a one-post topic (next post ids, alternating post1 and post2), and the preview and gallery show what sits between posts (Tracey, 2026-12-04). A recapture of a real multi-post thread replaces this on its own, since topics with two or more posts stay as captured.
- Capture workflow: `npm run build:capture-skin` writes `samples/musewith-capture.xml`. Jcink rejected that file's capture wrapper on import (2026-11-29, cause not yet found), so the working capture skin is `samples/musewith-capture-templates-only.xml`: the port with only the templates swapped. The assembler handles both capture styles, and gives port-wrapper captures Jcink's guest values (group 2). Tracey imports it and makes it the test board's default skin. `npm run capture` downloads about 8 guest pages into `reference/captures/` (it refuses to run unless the capture skin is active). Tracey can pick the pages: `npm run capture -- --forum=ID --topic=ID --profiles=ID,ID`. Pick a real multi-post thread for the topic (Tracey, 2026-12-05: a post template thread doesn't look like a real thread). Tracey switches the default back. Recapture whenever the test board's sample content changes.
- Screenshots: `npm run screenshot -- <spec.json> <capture.html> <out-dir> [--ads]` renders 375, 768 and 1280px in both themes, and runs the rendered contrast check (`scripts/rendered-contrast.js`): it measures every visible text's real computed color against what is really behind it, so CSS specificity surprises get caught. Text over the photo or faded on purpose is listed for a person to check. Playwright is preinstalled in cloud sessions (the script falls back to `/opt/node-tools/node_modules/playwright`).
- Review gallery: `npm run gallery` (or `npx tsx scripts/gallery.ts [specs...] --pages index,topic --out dir`) photographs every spec in `library/specs/` on the captured pages, desktop and phone, light and dark, with the mock ad. Each test skin is shot only on the pages its own part changes, compared with `foundation.json` (Tracey, 2026-12-04: a post row change needs topic shots, not the index). A post row skin gets the topic page, a profile skin the profile page, and so on. A skin that changes only its header or navigation gets the index and a topic page, since those parts look the same on every page (2026-12-04, to keep the gallery under its file limit). This reverses "header and navigation skins get every page." A skin that changes only ornaments gets the index, a topic and a profile, where every ornament spot shows. A skin that changes colors or fonts gets every page. `--all` shoots every page anyway. Topic pages get a second "end of post" shot, where the post buttons and the divider between posts sit. Skins that change the board stats part get a second index shot with the stats block in view. It also shows Jcink's stock pages (User CP, inbox, open message, search form and results, calendar) on `foundation` and `slim-sidebar-left`. It runs the rendered contrast check, the overlap check (`scripts/rendered-overlap.js`: any two lines of text drawn on top of each other, skipping decorative, hidden and screen-fixed text), the ornament check (`scripts/rendered-ornament.js`: card corners never touch text, dividers sit centered), the overflow check (`scripts/rendered-overflow.js`: anything running past the screen edge or trapped in a sideways scroll) and an ad check (the mock ad fully visible, not covered, full size) on every shot, and writes `gallery/index.html` with any problems listed at the top. Exits 1 on a problem. The latest gallery is published as a private artifact for Tracey (Skin Review Gallery, https://claude.ai/artifact/U68Xtq6eUrWKEHhf3ZhG66). Republish `gallery/artifact.html` with its `img/` files (root `gallery`, in batches of 250 files) to update it at the same link. The artifact holds at most 512 files, so the gallery keeps one file per identical picture and points every copy at it. When republishing, send only new or changed images and pass `null` for images the gallery no longer uses. Tracey reviews the gallery first and imports only what the mock cannot show (logged-in views, real ads, tapping). GitHub Actions (`.github/workflows/library-checks.yml`) runs type check, tests and the gallery on every push to `dev` that touches the library, engine, scripts or captures, and saves the gallery as a download on the run.
- Port check: `npx tsx scripts/compare-original.ts <original.xml> <port-spec.json> <capture.html>` renders an original skin and its port on the same page in both themes and lists every element whose computed colors or borders differ. Run it before handing Tracey a port to test. It caught Foundation's dark mapping errors that screenshots alone hid.
- Node's built-in fetch needs `NODE_USE_ENV_PROXY=1` in cloud sessions to reach the network. The npm `capture` script sets it.
- Buttons (Tracey, 2026-11-30, built 2026-12-05): `BUTTONS` in `src/spec/sections.ts` lists Jcink's 15 buttons and the skin macros that print them. `tokens.buttons` stores words, emoji or both per button (a look setting). `src/render/buttons.ts` draws each one: `skinMacros` for the paid skin's macros, `swapButtons` for the preview and `swapButtonsFromMacros` for the mock board, which swap the original macro output in captured pages (single or double quotes). No setting keeps the original macro exactly. Emoji-only buttons keep their words in `.mw-btn-sr`. `data-mw-btn` names the button, so scripts never read its words (`native.js` finds New Poll by it). Panel: Whole skin, Buttons. Emoji come from the buyer only.
- `library/blocks/`: pieces for the block editor's slots (section 13, "Slots and blocks").
- `library/`: the component library. `library/base/` holds the shared wrapper frame, base CSS, scripts and Jcink button macros. `library/parts/<section>/<part>/` holds each part: `part.json` (templates it fills, custom field roles), template `.html` files, `style.css`, and `wrapper.html` for header and navigation parts, and `crumbs.html` when a part moves the breadcrumb under the board header. A part may list options in `part.json` (`modifiers`, like a sidebar's side) and a `bodyClass`. Each picked option becomes a `<body>` class, `mw-<section>-<option>-<value>`, which the part's CSS reads. Each part pick also adds `mw-part-<section>-<name>`, so a part can adapt to its neighbors (the Foundation top bar shows board links unless the Foundation header already does). Navigation always offers a way around the board: `navigation.none` ("No navigation bar", a checkbox in the panel, Tracey 2026-12-05) keeps a small line of account links and the breadcrumb. Nav spots (Tracey, 2026-12-05): top bars offer option `place` (above the header or under it). `navigationSlots` in `src/render/frame.ts` puts the bar in the wrapper's `navigation` or `navigation-below` slot. Sidebars and the icon rail cover the left and right spots. Every navigation part, No navigation included, offers `phonebar`: a bar of board links fixed to the bottom of phone screens, in the base wrapper and `library/base/extra.css`. Top bars: Foundation, Bookmark ribbons, Centered (name in the middle, links on both sides) and Two rows (name and account on top, a link strip under it). Options a new part shares with the old one carry over when the buyer switches. The base wrapper wraps navigation and board in `#mw-shell` so page-shell parts can lay them out. The JS layer is `library/base/native.js` with `library/base/native.css`: it tidies Jcink's own page parts (pagination, Reply and New Topic buttons, Track/Email/Print, forum search and jump menu, mark as read, account switcher). Selectors come from a live board (jcink-skin-builder reference). It finds parts by class, ID or text, never by position, and requests nothing from the board. Navigation parts mark where the account switcher goes with `data-mw-switcher`. Ornaments: `src/render/ornaments.ts` builds each skin's three SVG motifs (divider, mark, corner) from the shape grammar per family, seed and `ornate` level, and checks them. `library/base/ornament.css` places them as CSS masks filled with the skin's colors. Where they show is the buyer's pick, spot by spot (`tokens.ornament.places`: header, headings, posts, marks, and corners per card). When `places` is not set, `ornamentPlaces()` derives it from the amount (light = dividers, medium = + marks, heavy = + all corners). Each spot is a body class: `mw-orn-header`, `mw-orn-headings`, `mw-orn-posts`, `mw-orn-marks`, `mw-orn-corners-<card>`. Parts mark divider spots with `<span class="mw-orn" aria-hidden="true"></span>`. Font spots (Tracey, 2026-12-04): a buyer can give single spots their own font (board name, navigation, category headers, forum titles, topic titles, names on posts, post text, profile names, member list names). The list is `FONT_SPOTS` in `src/spec/sections.ts`, stored as `tokens.typography.spotFonts`. Parts mark each spot with the class `mw-f-<spot>` in their templates (post text uses Jcink's `.postcolor`). A new part that shows one of these spots must carry the class. A test fails when a spot has no part that marks it. The skin CSS sets the font only for spots the buyer picked. Box corners (Tracey, 2026-12-04): `BOX_KINDS` in `src/spec/sections.ts` (header, navigation, category headers, forums, topics, posts, mini profiles, profiles, member list entries, board stats), stored as `tokens.shape.corners`, each corner in px up to `CORNER_MAX_PX`. Parts mark the element that draws the box (its background or border) with `mw-box-<kind>`. Category corners sit on the heading, never on the wrapper around the forums. The skin CSS sets only the corners the buyer moved, and clips cards to the new shape (`overflow: clip`). Header and navigation are never clipped, since they hold dropdowns and scrolling menus. A test fails when a kind has no part that marks it. Member pictures (Tracey, 2026-12-04): `AVATAR_SPOTS` in `src/spec/sections.ts` (post, profile, member list, small), stored as `tokens.avatars`, each with an optional shape, frame, frame color and focus. Parts mark the box around each picture with `mw-av-<spot>` (never the blurred copy behind a portrait). The skin CSS styles only the spots the buyer set. Size stays with the part. A test fails when a spot has no part that marks it. The uniqueness score counts picture styles under shape. Subforum styles (Tracey, 2026-12-04): every index part offers "tags" and "tiles" in its `subforums` option, on top of its own styles. They live once in `library/base/subforums.css` and read the box a part marks with the class `mw-subs`. A new index part must mark its subforum box and list both values. A test fails otherwise. Mini profile toggle (library part 8, 2026-12-08): every post row part offers `miniprofile` (shown, collapsible, toggle). `base.js` adds a Hide or Show profile button to each `.mw-box-miniprofile`, and `MINIPROFILE_CSS` in `src/render/miniprofile.ts` prints only when a skin picks collapsible or toggle. A new post row part must list the option and mark its mini profile box. A test fails otherwise. Category tabs and folding (library part 7, 2026-12-09): every index part offers `categories` (all, tabs, fold), marks each category box with `mw-cat` and its forums with `mw-cat-forums`. `base.js` builds the tabs or fold buttons, named from `.mw-f-category`. The CSS in `src/render/categories.ts` prints only when picked. A test fails when an index part lacks the option or the marks. Extra themes (library part 11, 2026-12-09): `tokens.themes.extra`, up to `EXTRA_THEMES_MAX` (3), each a buyer-typed name, a base (light or dark) and its own color roles, a look setting. The switch sets `data-theme` to the base, so every rule for that theme still applies, and `data-mw-theme="x<n>"`, whose colors print after (`tokensToCss`). `extraThemeInit` in `src/render/frame.ts` restores a visitor's pick (`mw-theme-x`) and prints only for skins with extras. `toggleConfig` adds `extras` only then. The panel's Extra themes group adds, names, removes and shows them, and Colors edits the one on screen (`ctx.extra`, `viewExtra`). `checkContrast` checks each under its own name. Text size for readers (2026-12-09): `tokens.extras.fontSizeToggle` prints `library/base/textsize.js` (an Aa button in the footer toggle spot, and in the light and dark switch's spot when that is the menu or header), `textSizeInit` in `src/render/frame.ts` (restores `mw-size` before the page draws) and the `:root[data-mw-size]` sizes in `tokensToCss` (`TEXT_SIZES`, only growing, root size kept on phones). Skins without it print none of this. Page width (library part 1, 2026-12-09): `tokens.shape.pageWidth` (boxed, wide, full), a look setting. `PAGE_WIDTH_CSS` in `src/spec/sections.ts` sets `--width-wrapper` and `--width-inner`. Boxed prints exactly as before. Parts cap wide boxes with `var(--width-inner)`, never a fixed number, except posts, which keep a readable width. Moving boxes (2026-12-04) retired with decision D1 (2026-12-08): `tokens.positions`, `data-mw-move`, Move things and the Positions group are gone. `migrate` drops old positions with a one-time note. Grid cells and Line up replace them (`docs/editor.md`). `library/base/stock.css` styles Jcink's stock pages (User CP, private messages, search results) by their classic class names, with the skin's own colors. `library/jcink/macros.json` is the macro catalog. `library/specs/` holds example theme specs.
- Site pages (Tracey, 2026-12-04): every page shares one frame from `scripts/site-layout.ts`: a top bar with the name, tabs (Home, Free templates, Skin Builder) and the account link, and a footer with links, the contact email and the MuseWith Discord invite (https://discord.gg/986zFY4aTr, Tracey 2026-12-07: for problems or just to chat). Hand-written pages live in `scripts/site-pages/` as content only, with a first-line `<!--page {...} -->` saying where each goes. `npx tsx scripts/build-site.ts` builds them and the template pages into `site/`. Edit the sources, never `site/*.html` directly, then rebuild and commit `site/`. Page scripts (`<script src="/...js">`) get a `?v=` stamp of their contents at build time, and `preview.js` asks for pack files with a stamp of the pack (`__MW_PACK__`), so a browser never mixes old and new files (2026-12-09). The home page shows the newest templates, the Skin Builder page holds the coming-soon note, how it works, the AI note and the refund terms.
- Free templates on the site: `npx tsx scripts/build-template-pages.ts` builds `site/templates/` from `templates/`: an index, and per template a live demo (`demo.html`, sandboxed frame), a copy button, a download and the README's directions (the directory post outline stays off the site). Which templates go live, in order: `scripts/site-templates.json` (Tracey picks). Page styles: `scripts/site-templates.css`. The output is plain HTML, committed, so Cloudflare serves it free with no build step. Rerun after any template changes. It also writes `site/templates/list.json` (names and addresses for the account and numbers pages). The index groups templates by type and has a search box over the whole library (name, type, genre, summary, features, plus common alternates like sci-fi and xmas in `ALSO`, Tracey 2026-12-04). `?q=` fills it in. Each template page has Save for later, a copy counter and a "Something wrong?" email link with the template filled in.
- Skin filters (Tracey, 2026-12-07): seasonal effects for any Jcink skin, a template type of their own (`templates/skin-filters/<name>/`, "Skin filters" on the site). No Lite editor. Each has `stylesheet.css` and `wrapper.html` (pasted at the very bottom of the stylesheet and the board wrapper, each with START and END lines), a README in the usual format, and `filter.json`: its blocks in paste order (`parts`), files the site hosts beside it (`assets`, like the train's engine) and attribute changes for the live preview only (`demo`, CSS selector to attributes, `{soon}` for a date 3 days ahead). The template page shows a fixed-height sample board (ad spot, `.maintitle` headers, `div.copyright`) and one Copy button per block. A copy counts once per visit. `node templates/tools/filter-preview.mjs skin-filters/<name>` writes `preview.png` from the built demo, then rebuild. Every effect: class prefix `mwfx-<id>`, index only unless `everyPage = true`, nothing covers or moves the ad, effects on the bottom of the screen step aside only while they would overlap Jcink's `div.copyright`, reduced motion respected, no requests to the board. Effects never share code, so any mix works. The master copy of all 11 effects is the private Seasonal Effects artifact (https://claude.ai/artifact/GqDgp4yAdiYTyHSL6zCYMd). Change an effect there first, then copy it here. The paid effects (Peeking reindeer, Twinkling lights, Falling leaves, Rising hearts, Fireflies, Peeking ghost, New Year fireworks) never go in this repo. They are advertised on Tumblr and sold through Ko-fi (Tracey, 2026-12-07). The Holiday Effects bundle holds lights, leaves, hearts, ghost and fireworks. Peeking reindeer and Fireflies sell one at a time. Each paid package's Start here guide points to the Ko-fi terms instead of carrying its own (Tracey, 2026-12-07). Genre template sets (Tracey, 2026-12-08): three paid sets (modern, supernatural, fantasy) of six matching templates each, sold on MuseWith through Stripe after checkout works, not on Ko-fi. A purchase unlocks the set on the buyer's account, including its Lite Editor. Their code never goes in this repo or in `site/`. The Worker serves it only to owners. The modern draft's master copy is the private review artifact (https://claude.ai/artifact/D8Tnxj2zbBSWYk6HR2EziH).
- Live preview (Phase 3, first version 2026-12-04): musewith.app/skin-builder/preview/ (not linked yet, noindex). `npx tsx scripts/build-preview.ts` writes `site/skin-builder/preview/`: the pack (`pack/base.json`, one file per sample page and per library part, `specs.json` with the base skins already parsed). Only the base skins in `library/bases.json` reach buyers (Tracey, 2026-12-04: the test skins all build on Foundation, so they confused the menu). The other specs are test skins for the gallery and tests and `preview.js`, bundled from `src/preview/client.ts`. Then run `npx tsx scripts/build-site.ts` and commit `site/`. Rerun both after any library, spec or capture change. CI fails when the committed preview is out of date. How it works: `src/preview/pack.ts` fills every part with the sample board's content at build time, so the pack holds no Jcink templates, macros or wrapper. `src/preview/compose.ts` puts a page together in the browser with the paid skin's own code (`src/render/frame.ts` and `fillTemplate`). `src/preview/scramble.ts` renames classes fresh on every render and drops stylesheet comments. A class any script mentions keeps its name. The client adds the watermark and the right-click and copy block (`src/preview/frame-script.ts`, the script added to every preview page). Links in the preview (Tracey, 2026-12-04): a link to one of the five sample pages (index, a forum, a topic, a profile, the member list) switches the preview to that page. Any other link or form shows a short note near the click instead of leaving. A test parses the frame script, since a slip in it breaks every link silently. Fine-tune controls (2026-12-04): `src/preview/tune.ts` builds the panel beside the preview from `pack/parts.json` (every part and its options) and `pack/fonts.json` (from `library/fonts.json`, the curated Google Fonts list). The panel is sorted by area of the skin (Tracey, 2026-12-05: the way she builds a skin), as tabs on desktop and folding areas on phones: Whole skin, Header and menu, Index, Topic list, Posts, Profile, Member list. Each area holds its own layout parts, spot fonts, box corners, member pictures and ornament spots. A control that changes more than one area says so ("Also changes: ..."). Opening an area moves the preview to its sample page (Index to the index, Topic list to the forum, Posts to the topic, Profile, Member list), so changes are in view (Tracey, 2026-12-05: forum image and picture settings looked broken from the topic page). This reverses the earlier one-list-of-groups panel. Controls: board name, layout (part and options per section, marked as the paid kind of change), themes (light, dark or both, and which opens first. With both, the light and dark switch: where it sits (floating corner, the navigation, the header or the page bottom) and what it shows (moon and sun, words, both, a plain switch with a sliding knob (Tracey, 2026-12-09, `src/render/toggle-switch.ts`, its CSS printed only when picked), or the buyer's own emoji, short word or https image per theme), stored as `tokens.toggle`, a look setting. `base.js` copies the switch into every spot marked `data-mw-toggle-spot` (headers mark one beside their search, navigation parts in their bar and phone menu, the base wrapper above the footer credit). When no marked spot shows on the screen, the floating switch stays, so visitors can always switch. `toggleConfig` in `src/render/frame.ts` hands the settings to the script as escaped JSON. A new header or navigation part must mark its spot. A test fails otherwise. A new theme starts from the other one through `deriveTheme` in `src/color/derive.ts`: hues kept, lightness flipped into safe bands, text nudged to readable), colors for the theme on screen, background and panels (what sits behind the page: a photo, a gradient or plain, stored as `tokens.backdrop`. A photo has its address, brightness and color per theme. A gradient (our own editor, Tracey 2026-12-06: `gradientEditor` in `tune.ts`) has 2 to 5 colors per theme, each with its place (`stops`, `from` and `to` kept as the first and last), and a shape: in a line (with a direction), in circles from a point, or sweeping around a point (with a starting angle), with the point's place (`x`, `y`). `gradientCss` in `src/render/tokens.ts` draws it. The contrast check advises on text over every color. Over a photo the buyer can lay a color or a gradient per theme with a strength (`tokens.backdrop.overlay`), drawn as an extra background layer above the photo. A picture from the buyer's device shows in the preview only, until saving exists. Plus how solid cards and panels are), member group colors (a color per group number from the buyer's Admin CP, per theme, add or remove a group), fonts and sizes, shape and spacing, member pictures (shape, frame, frame color and what stays in view, per picture spot), ornaments (style, detail, another design, each spot) and forum images. Colors use the picker in `src/preview/picker.ts` (Tracey, 2026-12-05): a shade square and hue strip (pointer or arrow keys), a hex box, lighter and darker steps in CIELAB, the skin's colors and the brief's mood colors to reuse, a contrast readout against the color's partner (`PARTNER` in `tune.ts`) and the browser's eyedropper where offered. It opens inline under its row, so it works the same on phones. Opening a theme or group color shows where it is used (Tracey, 2026-12-06): `showColor` sends `{mwFind}` to the frame (`FIND_JS`), which outlines what is drawn in that color (text, fills or lines, `ROLE_USE` in `tune.ts`), scrolls to the first one and flashes for 3 seconds. When the page has none, the preview tries the other sample pages. A change ends the flash. Every control can only produce a valid value. Every slider has a number box beside it (Tracey, 2026-12-06), kept inside the slider's range and snapped to its step. The panel keeps its scroll spot and the page's when it rebuilds (`redraw` in `tune.ts`). Contrast and 12px floor problems show live from the real checks, as recommendations (check severity `advice`). Fix opens a few choices, each keeping the hue: darker or lighter text, extra clear text, or a lighter or darker background (`nudgeToward`). The buyer may keep their colors. The 12px floor stays hard. Saving (2026-12-05): `src/preview/saved.ts` and the "Your skin" row on the preview page. Members save, open, save as new and delete skins (`/api/skins`, at most 25 each). Visitors see a login link. A draft of the skin on screen stays in the browser (`musewith-preview-draft`), so a login or refresh never loses changes, and unsaved changes come back on top of a saved skin. `?skin=<id>` opens a saved skin. Undo all changes goes back to the saved version. A picture tried from the device is never saved. Views (Tracey, 2026-12-05): Desktop, Tablet and Phone draw the page at its real width (1280px or the stage's width if wider, 768px, 375px). When the stage is narrower, `fit()` in `src/preview/client.ts` shrinks the frame with a scale transform, so phones show the true desktop layout. Zoom in shows it full size with scrolling. Dragging and resizing work in Desktop and Tablet only (R8). A test composes every part with every option on every page. New fonts: check each name at fonts.googleapis.com first, since one bad name breaks every font on the page. `src/test/preview.test.ts` proves the preview equals the paid skin on the mock board for every spec, page and theme, that scrambling changes nothing on screen, and that the pack holds no Jcink macros. Browser code must not import zod: `composePreview` takes an already parsed spec, and `LAYOUT_SECTIONS` lives in `src/spec/sections.ts`. Captured board text that holds a Jcink macro (the test board's group formatting prints `<!-- |g_id| -->`) is stripped when a capture is read.
- Brief page (Tracey, 2026-12-05): musewith.app/skin-builder/brief/ (not linked yet, noindex). Source `scripts/site-pages/brief.html`, script `src/brief/client.ts` (bundled by `scripts/build-preview.ts` into `site/skin-builder/brief/brief.js`). The brief's shape and cleanup live in `src/brief/brief.ts` (no zod, so the page can use it). Only genre and a vibe word are needed. Mood images stay on the buyer's device: `src/brief/palette.ts` picks each image's main colors (k-means in CIELAB, fixed seed), and the buyer taps colors into the palette. The draft is kept in the browser's storage for now. Genre and vibe are free text: no suggestion lists, since suggestions must come from our own word lists (section 5), not from Claude. Board setup (2026-12-05, buyer flow step 3) is the "Your board" section of the same page, all optional: "Will your board have mature content?" (yes, no or not sure, stored as `brief.board.mature`), member groups by Admin CP number with the buyer's names, categories with their forums, topic prefixes (start as Open, Closed, Private, buyer renames, removes or adds), and whether the board shows stats or ranks. Stored as `brief.board` (`cleanBoard`). "Add Mature" shows only after a yes. Mature content or a Mature prefix gets a note (`MATURE_NOTE` in `briefNotes`): Jcink allows mature content only on Premium, and if Premium lapses it has to come down. Never a block. The builder's Member group colors shows the brief's group names and offers to add each group in one tap. Custom field mapping (2026-12-05, buyer flow step 4, typed list and guided form): the brief's "Custom profile fields" takes rows of number and name, or a pasted list (`parseFieldList`: "3 Age", "field_3: Age" and similar), stored as `brief.board.fields`. In the builder, Whole skin, Custom profile fields lists every field spot the picked parts use (`ctx.fieldRoles()`, computed by `src/preview/client.ts` with `partFields`). Each spot picks one of the buyer's fields or Not on my board, which writes `spec.fields`. With no list, each spot takes a typed number. "Match my fields by name" (`matchFields` in `src/preview/fields.ts`) is plain word matching, never AI, and the buyer checks each pick. The ACP screenshot reader comes with the AI. Field sheet (2026-12-05): `src/render/fieldsheet.ts` turns the skin's field roles and `spec.fields` into a plain printable page: fields to make, then fields already on the board, each with what it holds in plain words. Our saved wiki pages don't name Jcink's field types, so the sheet does not guess them. The builder's "Download field sheet" button uses it now. The paid package uses the same code (Phase 4).
- Site server: `worker/index.ts` is a Cloudflare Worker that runs only for `/auth/*` and `/api/*` (`run_worker_first` in `wrangler.jsonc`). Everything else is served from `site/` with no Worker run. It handles Discord and Google login, sessions, saved templates (favorites), the copy counter, removing templates from a member's saved or copied list (`/api/list/remove`, pick some or clear all, Tracey 2026-12-04: the copied list grows long. Copied ones are only hidden through `copies_cleared`, so copy counts never drop, and a new copy shows again), saved skins (`/api/skins`: list, open, save, delete, the spec checked with `themeSpecSchema` before it is stored, table `skins`), account deletion, Tracey's numbers (`/api/stats`) and member management (`/api/admin/*`), both only for emails in the `ADMIN_EMAILS` secret. Members page `site/admin/` (Tracey, 2026-12-04): search members, ban and unban (a ban logs them out at once and blocks login, admins can't be banned), and give a discount by percent, permanent or with an end date. Bans and discounts live in the `user_flags` table, every change in `admin_log`. `/api/me` returns the member's active discount, and checkout must read it (Phase 4). The account page shows owner links (Members, Template numbers, Skin preview) only to admins. No IP address bans (Tracey, 2026-12-04): shared addresses (phone networks, schools) would block innocent people. Do not re-suggest them. D1 tables are created on first use, schema at the top of the file. `site/account.js` is the shared page helper. Pages: `site/account/` (join, saved and copied templates, log out, delete) and `site/stats/` (copy and save totals). Tracey's setup steps: `reference/setup/accounts.md`. Test locally with `npx wrangler dev` and a copy of `wrangler.jsonc` with a dummy database ID (`--local`). To act as a member, insert a `users` row and a `sessions` row (`id_hash` is the SHA-256 of a cookie value you pick) with `wrangler d1 execute --local`, then send that value as the `mw_session` cookie. The Worker may export only its handler: a plain `export const` stops it from starting.
- Affiliates (Tracey, 2026-12-09): the footer's affiliate buttons are `AFFILIATES` in `scripts/site-layout.ts` (88 x 31, images stay on the affiliate's host). Add one there and rebuild. "Request affiliation" goes to `/affiliates/` (`scripts/site-pages/affiliates.html`): our buttons and icons in `site/affiliates/` with copy code, and a members-only form. `/api/affiliate` in `worker/index.ts` keeps each request in `affiliate_requests` (3 per member a day), lists them on /admin/, and can email them through the `AFFILIATE_MAIL` send_email binding to the secret `AFFILIATE_EMAIL_TO`, with the member as Reply-To. Email is off for now (Tracey, 2026-12-09): the binding line waits, commented out, in `wrangler.jsonc` until she adds the secret. The destination address never reaches the browser, not even in page comments. Cloudflare only sends to inboxes verified in Email Routing, so that secret is the Gmail hello@musewith.app forwards to, never written in this public repo. The buttons were drawn from the logo concepts artifact's teal and coral palette (https://claude.ai/artifact/BozjZ6XMk4NpnaiUPEiA4m).
- Privacy policy: `site/privacy/index.html` (musewith.app/privacy/), linked from every footer and the join text. Claude wrote it at Tracey's request (2026-12-04). This reverses "policy wording is Tracey's" for the privacy policy only. The license, refund and AI disclosure wording stay hers. Update the policy and its date whenever the site starts keeping something new (payments, briefs sent to Anthropic, the sold skin archive). `reference/setup/privacy-policy-outline.md` lists what each later piece adds.
- Free Lite Edits (Tracey, 2026-12-06): `/templates/<type>/<name>/edit/`, linked by a "Free Lite Edits" button on the template page. Visitors change colors, fonts, image frame sizes and focus, and delete pieces, with no account and no AI. Everything runs in the browser, and choices are kept in its storage per template. The engine is `src/lite/edit.ts`: it edits the template's own text (never a rebuilt DOM, which would scramble `[dohtml]` and spacing) and always recomputes the output from the original plus the choices. Colors come from the template's variable block (`--name: #hex; /* label */`). Fonts, image frames and deletable pieces come from `templates/<type>/<name>/lite.json`: fonts by family as written, frames by CSS selector with size ranges (phone rules scale with them), pieces by class (with `nth`) or by tag inside a class. "Remove the notes for me" (on by default) strips HTML comments and CSS comments. The credit link can't be a piece. The page is `src/lite/client.ts`, bundled into `site/templates/lite.js` by `scripts/build-template-pages.ts`, which writes an edit page for every template with a `lite.json`. It runs the rendered contrast check inside the preview and Jcink's post checks on the output. `src/test/lite.test.ts` checks every map against its template, every deletion keeps the markup whole and the credit in, and edited code stays Jcink-safe. Copies from it send `lite: true` to `/api/copy`, counted in `lite_copies` and shown as Lite edits on the numbers page. Edit pages are noindex while in beta. First release: the six post templates. Every template has one since 2026-12-06 (Tracey liked the first release). Whole-page templates (face claims, directories, guidebooks, rules): the preview shows the page as is, the START and END lines survive "Remove the notes", and pieces never include what a template's script looks for (search, sort, group buttons, tabs, counts). A test checks this. A color name set twice gets `@2` on its second line (Evergreen's holiday colors, shown first under "Holiday look"). `"square": true` frames get one Size slider. A frame inside a grid only gets a size when the grid follows it (Manifest's card column is `auto`). Neighborhood's pictures have none, since its labels and rows are separate grids.
- Template credits (Tracey, 2026-12-04): every free template ends with a small "designed by Parrish" link to https://musewith.app. This reverses "template by Parrish".
- Problem reports for free templates come by email (Tracey, 2026-12-04): a mailto link to hello@musewith.app with the template's name and page in the subject and body.
- `samples/`: generated skins for testing on the test board. Only `foundation-port.xml` and the capture skins are kept (2026-12-05). Build others on request with `npm run build:skin -- library/specs/foundation.json samples/foundation-port.xml --test`. Always use `--test` for samples: it names the skin "Foundation TEST <date time>" so Tracey can tell a test import from her original in the ACP.
- `scripts/build-macro-catalog.mjs`: rebuilds the macro catalog from `reference/jcink-wiki/`. The one-time Foundation port tools (`split-foundation.mjs`, `port_foundation_templates.py`, which listed every port fix) were removed 2026-12-05. They stay in git history. The library files are edited directly now.
- `reference/jcink-wiki/`: saved raw copies of the Jcink wiki pages we rely on. Read these instead of guessing.
- `src/uniqueness/score.ts`: the 40% difference score. Its weights must match section 13.
- `src/test/`: tests and a sample spec
- Commands: `npm test` runs the tests, `npm run typecheck` checks types, `npm run build:skin -- <spec.json> <out.xml>` builds a skin and prints its check results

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
4. Custom fields: the buyer's existing fields come in as an ACP screenshot (read by AI), a typed or pasted list, or the guided form. Or they adopt the skin's recommended field set. Buyer confirms every mapping. Every skin ships with its recommended field set and a field sheet that says what each field is for and how to set it up (type, required or not), built from the parts' field roles. Decorative details that use a field fall back to a Jcink macro when it is not mapped.
5. Generate: AI turns the brief into a theme spec. The engine renders it.
6. Fine-tune: live controls for colors, fonts, part picks, density, corner style, avatar settings, page shell. Contrast warnings inline. Desktop and tablet get the full builder. Phones get the free changes (colors, fonts, sizes, images, button words and other look settings) with a small preview. Moving pieces, zones and layout picks are desktop and tablet only (Tracey, 2026-12-05). This reverses "works on phones, designed for desktop first." Built 2026-12-06: `PHONE_QUERY` in `src/preview/tune.ts` (under 700px) drops the Layout group and adds a short note, and `client.ts` draws the preview at 42% of the screen's height. `site/style.css` keeps the preview stuck to the top while the controls scroll under it, and lets the site's top bar scroll away on that page.
7. Preview: live, watermarked, in the browser (section 7)
8. Choose tier and pay
9. Checks run. Clean skins release at once. Flagged skins go to Tracey's queue.
10. Download: full XML, templates-only XML, install guide PDF, field sheet, image size guide, add-on files
11. Edits: per section 8
12. Updates: library bug fixes trigger a notice and a fresh download

### Images in a skin (decided 2026-11-29)

- Every image spot has a fixed frame. Images of any size are scaled and trimmed to fit it (object-fit: cover), so an upload never causes scrolling or breaks the layout. A broken image link hides its frame.
- Where the forum image sits (Tracey, 2026-12-05): `tokens.forumImages.place`, a look setting: the layout's own spot, top, left, right, left and right taking turns, center (under the description), bottom, or behind the words (the image fills the box, words on a dark band). Index parts wrap everything but the frame in `.mw-frame-body` (no room of its own until a spot is picked), and `library/base/frames.css` places it. A part names its own spot in `part.json` `forumImagePlace` (Cards: left, Grid tiles: behind). Side spots default to the landscape shape. Phones stack left and right on top.
- Forum images: the admin pastes an image anywhere in the forum description. The JS layer moves the first image into the frame. Buyers pick the style (none, thumbnail, banner, square tile), the shape (wide, landscape, square) and what stays in view (top, center, bottom). More options get added as the library grows.
- Image settings are look settings: free to change after purchase (Tracey: free changes matter while the library keeps growing). They live in the theme spec's tokens, not the part picks.
- Install guide (Tracey, 2026-11-29): short, clear, easy-to-read setup directions, separate from the XML. For every image spot on the board (wrapper and header images, images in macros, forum images, profile and post images, anything else), say where to paste it, in what form (HTML, BBCode or a plain address, and whether the spot needs [dohtml]), and the exact size to upload for the frame the buyer chose. Parts declare their image spots in `part.json` so the guide is built from the skin's own parts.
- Free templates in the install guide (Tracey, 2026-12-04): the guide shows exactly where in the skin's wrapper and stylesheet a buyer pastes a free MuseWith template (post template, face claim template and the rest) to make it the default for their new skin. Build this from the skin's own wrapper and CSS, so the spots match what they bought.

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
- Custom fields resolve only in the wrapper (viewer's own values), mini profile, profile, post row and member list row. Jcink's wiki lists custom fields for member list rows too (found 2026-11-29). This reverses the earlier list, which left member list rows out.
- Never put custom field output or any text macro in an HTML attribute. Render to a hidden element and read textContent in JS.
- Exception (approved 2026-11-29): macros whose values Jcink generates itself may go in attributes. These are numbers (ids, counts), true/false flags (the `g_*` permissions), class names Jcink documents for CSS (`type`, `class_new_post`, `post_css`, `collapsed_class`), style values (`collapsed_style`) and Jcink URLs (`*_url`, `permalink`, avatar and photo URLs). Example: `class="m-<!-- |g_id| -->"`. Never in attributes: custom fields, names, titles, `website_url` and any other member-typed text. `library/jcink/macros.json` marks each macro's attribute class, built from Jcink's wiki.
- Post rows must contain `<a name='entry<!-- |pid| -->'></a>` (permalinks) and Jcink's exact quick-edit block, used once. Both are required by Jcink's wiki. The required-pieces check enforces them.
- Field values may contain HTML. Match by contains, not equals.
- Empty fields hide (Tracey, 2026-12-05). The template engine wraps every `{{field:x}}` value in `<span class="mw-fv" data-mw-empty>` (no room of its own) and marks the first element of each kept `{{#if field:...}}` block with `data-mw-empty-group`. `base.js` hides a value that is blank or "No Information", and a group when every value in it is blank. A card of three fields stays while one is filled.
- Use compareDocumentPosition for native element detection, not sibling-walking.
- UTF-8 characters, not CSS escape sequences.
- Minimal, admin-actionable comments only in shipped files.
- When a designer's color fails contrast, keep the hue and move lightness only as far as needed, using `nudgeForContrast` in `src/color/color.ts`. Never swap in a different color. Record every nudge with the original value (see `_notes` in `library/specs/foundation.json`).
- Corner roundness per kind of box (Tracey, 2026-12-04): every kind of box (header, category, forum, post, profile, sidebar and the rest) gets four corner sliders. Each starts as "same as the rest of the skin," so buyers can make their own shapes.
- Small visual details are what make a skin feel unique (Tracey, 2026-11-29). Carry every one over in a port. When a detail depends on optional data like a custom field, give it a fallback from a Jcink macro so it still shows when the field is not mapped. Example: Foundation's faded writer's alias behind the post header falls back to the character's name (`author_name`).

### Editor rebuild (Tracey, 2026-12-08)

Tracey approved a rebuild of the drag and drop editor. The plan is `docs/editor-rebuild-plan.md`, milestones M0 to M8. Where this section's "Slots and blocks" text disagrees with the plan, the plan wins.

- D1. Pixel nudges on pieces, element order and nudges (`spec.moves`) and movable boxes (`tokens.positions`) retire. Grid cells and line-up replace them. Element styling stays. Saved skins lose their nudges, with a one-time note. This reverses "each element should be moveable" (2026-12-06) for element order inside a piece, and rows and nudges (2026-12-05).
- D2. (Replaced by R1, 2026-12-08.) Free placement is a "Place freely" switch per spot. A first drag in a normal spot reorders it, with an insertion bar. The grid's starting layout comes from the library (the slot's `axis` or authored cells), never from measuring the page. This reverses "the first drag makes a grid" (2026-12-07).
- D3. (Amended by R2, 2026-12-08: drops over pieces overlap, Waiting retires.) A drop lands only where the preview shows an insertion bar or highlighted cells. Anywhere else cancels. This retires the left, center and right guides and the whole-box drop (2026-12-06), and the 160px nearest-piece catch (2026-12-08).
- D4. In M8, the editor's how-it-works text moved to `docs/editor.md` and the history of reversals to `docs/decisions-log.md` (done 2026-12-08). CLAUDE.md keeps each decision in short form with links.
- D5. (Changed by the free placement plan: `dev` merges into `main` only when Tracey says so.) All rebuild work stays on `dev`. No merge into `main` until M8 passes and Tracey approves.
- D6. (Replaced: no editor features beyond the free placement plan until F10 passes.) No new editor features until M7 passes. Tracey's test notes become acceptance scenarios or Parked ideas, never same-day patches. Look settings and everything outside the editor stay open.

### Free placement (Tracey, 2026-12-08)

Tracey approved a free placement editor. The plan is `docs/editor-plan-free-placement.md`, milestones F0 to F10. Where it disagrees with the rebuild plan or "Slots and blocks", it wins. Full text and what each reverses: `docs/decisions-log.md`.

- R1. Free placement by default. The first drop into a flow box makes it a grid from `library/layouts.json`. Line up makes it a flow again. 12 columns, up to 24. No pixel nudges. Reverses D2.
- R2. Every box takes drops, empty ones included. Pieces may overlap, with layers. Waiting retires. A drop lands only where the preview shows. Amends D3.
- R3. Macros decide where a piece may go (`library/jcink/macros.json`, `library/jcink/meanings.json`). Copies allowed. Reverses "pieces move only inside their component" and "once per component".
- R4. Every element can move, resize and go, within its macros' templates. Jcink's required pieces stay locked.
- R5. Containers sit in five page regions: top, under, left, right, bottom. The ad, the board and the copyright never move. Built in F6 (2026-12-08): `spec.layout.page`, `src/spec/page.ts`, the hard ad safety check `src/checks/adsafety.ts`. Buyer boxes are header slots `box-c<n>`. How it works: `docs/editor.md`, "Page regions".
- R6. Full style set: borders per side, corners one by one, shadows with direction and strength, background layers, spacing, size and effects. Built in F7 (2026-12-08): spec version 4, `src/spec/style-v4.ts` moves old styles with identical CSS, the Style card's box groups in `src/editor/panel/style-box.ts`, and a hard guard on elements that hold the ad or copyright. How it works: `docs/editor.md`, "Style set".
- R7. A click selects. Outline, handles and toolbar stay until another element is selected. Hover only outlines.
- R8. Phones style, view and do safe edits. No drag or resize on phones. Built in F9 (2026-12-08): Hide on phones and phone order per piece (`phone` on a piece, CSS under the phone breakpoint only), the Layers list in the phone panel. How it works: `docs/editor.md`, "Phones".
- R10. True drag and drop (Tracey, 2026-12-09). The real piece follows the pointer (`src/editor/frame/lift.ts`), its center picks the box, and it lands where it shows, snapped to the grid. This reverses snapping the drop to the pointer. Fine rows (T2): a box a buyer drags in gets 8 px rows (`FINE_ROW`, `grid.fine`) that grow with their words, `GRID_ROWS_MAX` is 400. Alignment guides (T3) and the never-lost check (T4) are in `docs/editor.md`, "Drops". Plan T1 to T4: `docs/editor-plan-true-drag.md`.
- R11. Canvas editor (Tracey, 2026-12-09, after her video showed the frame shrinking to a sliver in a side box and the board name breaking one letter per line). Plan: `docs/editor-plan-canvas.md`, agreed with Gemini in four council rounds (`npm run council`, `scripts/council.ts`, log `docs/council/canvas.md`). A header is one canvas: every piece has its own frame (48 columns, 8 px rows, 0-based), so its size travels with it. Panels are pieces drawn under the rest. This reverses nested slots inside headers once K3 lands. Spec version 5 (`spec.layout.canvases["<part id>/main"]`, `src/spec/canvas.ts` for the rules: push down, panel carry, print and phone order), `src/render/canvas.ts` prints it for the paid skin and the preview through `expandSlots`, `CANVAS_CSS` only in skins with a canvas. Starting frames: `library/canvases.json`, from `npx tsx scripts/canvas-layout.ts --write` (rerun after any header part change). Scenarios C1 to C11: `scripts/e2e/scenarios-canvas.ts`. K2 (2026-12-09): the editor works on the canvas. A header with no canvas is marked as one in the preview, and the first edit converts it from the measured frames (`src/editor/canvas-edits.ts`, `src/editor/frame/canvas.ts`). Words grow their rows after an edit, never when a skin opens. Choices: `docs/decisions-log.md`, "Canvas editor, K2". K3 (2026-12-09): phones, pictures' shapes (`src/editor/panel/canvas-card.ts`), pieces and library elements from other boxes on the canvas, the old header scenarios rewritten for it, and C1 to C11 run in CI with the rest. Choices: "Canvas editor, K3". Tracey's first live test (2026-12-09): borrowed pieces move on the canvas, the ornament divider shows its motif, plain shapes in Add pieces (`SHAPE_BLOCKS`), no Words settings without words, and layer buttons dim when they would change nothing. Scenarios C12 to C15: `scripts/e2e/scenarios-pieces.ts`. Choices: "Canvas editor, Tracey's first live test". The rest of the builder (Tracey's go, 2026-12-09): `docs/editor-plan-canvas-zones.md`, agreed with Gemini in five rounds (`docs/council/canvas-all.md`). Navigation is a fixed canvas like the header. Cards (posts, mini profiles, profiles, forum, topic and member rows, board stats) are card canvases with zones: top bar, 1 to 3 body columns, bottom bar. Live words grow their zone, never overlap, and body columns stack under 768px. Milestones L1 (navigation) to L7 (board stats).
- R12. Ornament stamps (Tracey, 2026-12-10): each part of each ornament (divider line, motif, mark, every corner) becomes its own stamp with free placement on any canvas, so parts mix and match across families. Details: `docs/decisions-log.md`. Built 2026-12-10: kinds `ornline`, `orncenter`, `ornmark`, `orncorner` (`STAMP_BLOCKS`), drawings from `stampParts` in `src/render/ornaments.ts`, printed by `src/render/stamps.ts` only in skins with stamps. How it works: `docs/editor.md`, "Ornament stamps".
- R9. A Jcink Default base skin. Built in F8 (2026-12-08): `library/parts/<section>/jcink/`, `library/specs/jcink-default.json`, second in `library/bases.json`. Jcink's table structure and class names, light theme in Jcink's colors.
- D6 now reads: no editor features beyond this plan until F10 passes (F10 passed and merged 2026-12-08). D5: `dev` merges into `main` only when Tracey says so. Library parts (Tracey, 2026-12-08): each new library part merges into `main` as soon as its proof passes, so she can test live. This changes D5 for library parts only.

### Slots and blocks (block editor, Tracey 2026-12-05, rebuilt 2026-12-08)

How the editor works now: `docs/editor.md`. Its history and every reversal: `docs/decisions-log.md`. In short:

- A part is the layout starting point. Its templates mark slots with `{{slot:name}}`, and `part.json` `slots` says which kinds of piece each slot takes, its defaults and its axis. Pieces are blocks in `library/blocks/<id>/`.
- Macros decide where a piece may go (R3, F4): `library/scope.json` lists the templates each block fits. A piece keeps its own block in a part without one for its kind. Copies (`kind~2` to `kind~19`, Copy ⧉ or Ctrl+D) get their own element addresses and ids. A box that refuses a piece says why. This reverses "pieces move only inside their component" and "once per component".
- The spec stores each changed slot as a box in `spec.layout.boxes`, keyed `slot:<part id>/<slot>`, holding `{pieces, grid?}` (spec version 3, F2, `src/spec/arrangement.ts`). Pieces taken off the page stay with `hidden: true`. A slot left out uses the part's default. A layout setting, so the paid kind of change.
- Own pieces have their kind as id. Buyer-made pieces (link, fact, words, `CUSTOM_KINDS`) get `c1`, `c2`. Their words are checked (`isSafeLabel`, `isSafeHref`, `isSafeText`) and escaped.
- A slot is a flow (list order) or a grid (cells, 12 columns, Finer grid up to 24). The first drop into a flow makes it a grid from `library/layouts.json` (built by `scripts/slot-layout.ts`, never measured at run time). Line up makes it a flow again (`lined`). Pieces may overlap, with layers (-10 to 10). Hidden pieces never print. Waiting is retired (F3). Words over a picture get advice and a one-tap shade. Phones stack pieces in reading order.
- Only `applyEdit` (`src/editor/edits.ts`) and `migrate` (`src/spec/migrate.ts`) change a layout. Rendering never changes its input.
- `resolveDrop` (`src/editor/drop.ts`) decides every drop. A drop lands only where an insertion bar or highlighted cells show. Never add a drop rule without its scenario first.
- The preview frame runtime is TypeScript in `src/editor/frame/`, behind a double-buffered stage (`src/preview/stage.ts`). Every message carries the render's `gen`.
- The panel's arrangement card (`src/editor/panel/arrangement.ts`) and the Add pieces drawer (`src/preview/drawer.ts`) send the same edits.
- Settings per piece (hidden facts, own labels), wrapper slots, nested slots (Foundation's Quick Links, the Hero's name panel), bundles that split into pieces (`SPLITS`), and kinds that fit anywhere their macros resolve all carry over.
- Every element has an address (`src/render/elements.ts`), locked in `library/addresses.lock.json` (`src/test/addresses.test.ts`). Renames go in `library/migrations.json`.
- Acceptance: `npm run build:site`, then `npx tsx scripts/e2e-editor.ts` (every scenario, also in CI. Cut ones and why: `docs/editor.md`, "Tests"). The harness is `scripts/e2e/harness.ts`, the scenarios `scripts/e2e/scenarios-*.ts`.
- Later, both priority before release: two pieces stacked in one cell, and words over a picture on purpose with a readability check.

### How PBP boards are set up (Tracey, 2026-11-29)

- Each writer first makes an OOC (out of character) account. They then make one account per character and connect them with Jcink's native account linking (parent and child accounts, macros `parent_id` and `parent_name`).
- Boards almost always have a custom field holding the writer's alias, so readers can tell who is writing a character in a thread. Design parts around this. Foundation's post header shows the character's name large in front and the writer's alias faded behind it. Jcink's post row has no macro for the linked OOC account's name, so the alias must come from a custom field. Every skin's recommended field set includes it.

### Design space: buyer choices, no house style

No option is a default the buyer has to fight. Give buyers as many easy choices as the library can test (Tracey, 2026-12-03): a fully custom skin sells for $200 to $300, so the closer the builder gets to a whole custom skin, the more it can charge. When a part has a fixed size, shape or style, ask whether it can be a buyer choice. Ebon Ash choices (alternating posts, portrait overlap, 25 to 30% portrait width, hover dossiers, group color washes) are options, not rules.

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
| Ornament | None to heavy, and the buyer picks each spot: header divider, heading dividers, post dividers, heading marks, corners per kind of card (Tracey, 2026-12-04) |
| Buttons and links | Every button and link the macros print (New Topic, Add Reply, New Poll, Closed and the rest) shows words, emoji, or both. The buyer picks per button, so they can mix and match (Tracey, 2026-11-30). A look setting, free to change after purchase. Words default to Jcink's own labels. Emoji come from the buyer or our own list, never the AI. Emoji-only buttons keep their words for screen readers. |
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

Some real macros are missing from Jcink's wiki. Add one only with evidence that it works on a real board, in the `OBSERVED` list in `scripts/build-macro-catalog.mjs`, with the evidence in its description. Example: `total_topics` in board stats, confirmed 2026-11-29.

### Uniqueness

Simulation of 200 skins (100 users, 2 each) on the 4 most visible surfaces:

| Library design | Combinations | Share a full layout (even picks) | Share a full layout (AI favors popular picks) |
| --- | --- | --- | --- |
| 3 whole variants per surface | 81 | 92% | 89% |
| 5 whole variants per surface | 625 | 27% | 64% |
| Composable parts | 14,400 | 1% | 41% |
| Composable parts + anti-repeat rule | 14,400 | about 1% | about 1% |

**Uniqueness rule (decided 2026-11-29).** Two paid skins may share the same layout, as long as about 40% of the whole package is different. This replaces "no other buyer gets the same combination."

Difference score, compared against every sold skin and every free beta skin. Each dimension scores 0 (same) to 1 (fully different), then the weights add up. Weights are a starting point to tune in beta:

Color counts more than fonts, and each major section of the skin carries its own share of the layout weight (Tracey, 2026-11-29):

| Dimension | Weight |
| --- | --- |
| **Layout, by section (40% total)** | |
| Header | 6% |
| Navigation and sidebar | 6% |
| Index and forum layout | 8% |
| Post row and mini profile | 10% |
| Main profile | 6% |
| Topic list | 2% |
| Member list | 1% |
| Board stats | 1% |
| **Everything else (60% total)** | |
| Color palette, both themes | 25% |
| Typography (font pairing and type scale) | 12% |
| Shape and density (radius, borders, shadows, spacing, member picture styles) | 10% |
| Ornament motif set | 8% |
| Extras (group theming, prefix style, stat display, toggles) | 5% |

A skin must score at least 40% different from every other skin. Example: an identical layout passes with a new palette, new fonts and a new ornament set (25 + 12 + 8 = 45%). A skin that changes only the header and post row (16%) also needs about 24% from color, fonts or shape.

Required mechanisms:
- Anti-repeat rule: track part usage. When two parts fit a brief equally, the less-used one wins.
- Fingerprint check: score each new skin against every sold and free skin before preview, and again after any paid layout edit. Under 40% means re-pick secondary parts or adjust tokens until it passes.
- Uniqueness promise at checkout: every skin is at least about 40% different from every other skin we have made.
- Signature ornament: each skin gets an SVG motif set picked from a constrained shape grammar and validated by the checks. The AI picks grammar parameters, it does not draw.
- Ornament families at launch (Tracey, 2026-11-29): Botanical (leaves, vines), Celestial (stars, moons, constellations), Art Deco (fans, stepped lines, diamonds), Minimal line (rules, dots, brackets). Each has adjustable settings (density, how ornate, corners) so skins differ. Refine and expand later.
- The library grows on a schedule. Owners get new parts through updates.

## 14. Quality gates

| Check | Type | When |
| --- | --- | --- |
| CSS brace balance, HTML comment nesting | Hard | Every order |
| XML schema match | Hard | Every order |
| Macro whitelist | Hard | Every order |
| Custom field scope (only the 4 valid templates) | Hard | Every order |
| No custom field or text macro output in HTML attributes (numeric and true/false macros allowed) | Hard | Every order |
| Wrapper contains `<% COPYRIGHT %>` and `<% BOARD HEADER %>`, and no CSS or JS targets Jcink's ad container | Hard | Every order |
| Copyright notice visible and readable (contrast, size, not hidden or off-screen) | Hard | Every order |
| JS layer makes no repeated or polling requests to the board | Hard | Every order |
| Jcink ad visible and unchanged in size and position at all 3 widths | Soft | Library changes (GitHub Actions) |
| Contrast, every pair, every theme (4.5:1 body text) | Recommendation, buyer confirms at checkout | Every order |
| Ornament corners clear of text, dividers centered, in the browser | Hard | Library changes (GitHub Actions gallery) |
| Rendered contrast: real computed text colors against real backgrounds, in the browser | Hard | Library changes (screenshot run) |
| 12px computed font floor | Hard | Every order |
| Buyer-typed custom CSS or HTML | Soft | Every order |
| Low-confidence field read from a screenshot | Soft | Every order |
| Text over uploaded images | Soft | Every order |
| Headless render at 375, 768, 1280px | Soft | Library changes (GitHub Actions) |
| Text overlapping text, in the browser | Hard | Library changes (GitHub Actions gallery) |
| Nothing wider than the screen or stuck in a sideways scroll, in the browser | Hard | Library changes (GitHub Actions gallery) |
| Visual diff against last good render | Soft | Library changes (GitHub Actions) |

Hard fails block release. Soft flags go to Tracey's QA queue. Readability is the buyer's call (Tracey, 2026-12-04): contrast problems show as recommendations, and Fix opens a few color choices instead of picking one. At checkout the buyer sees the list and confirms once ("I understand some text is hard to read"). This reverses "contrast is a hard check." The Jcink copyright notice stays a hard check, since Jcink's terms require it to be readable. A mock Jcink renderer with sample macro output for every template lets skins be checked without a live board.

## 15. Timeline and build order

**Pace decision (Tracey, 2026-11-29): no capped launch and no fixed hours budget. Power through and reach full release as fast as possible.** This reverses the 14 to 16 week plan below, which stays only as a reference for scope and order. Do not re-argue the pace. Build in the order below and keep Tracey's checks short and mobile-friendly.

Original estimate, set 2026-11-29. Planning assumed about 10 hours a week of Tracey's time. Her time is the limit, not Claude's: she starts sessions, reviews, merges and tests every part on the test board in both themes, at phone and desktop width, with ads on and off.

Site first (Tracey, 2026-12-04): accounts, a copy counter on the free templates, and easy problem reports by email come before the Skin Builder (Phase 3), so the templates can bring traffic now. This reverses the order above, where accounts came with the hub in weeks 11 to 14.

### Minimum library at launch

About 35 parts, giving about 3,900 layout combinations before tokens:

| Area | Parts at launch |
| --- | --- |
| Page shell | 3 nav styles (top bar, left sidebar, right sidebar) × 3 headers (none, slim, hero) |
| Index (forum row) | 3 layouts (rows, cards, grid) × 2 subforum styles, plus 2 category heads |
| Post row with mini profile | 3 portrait styles × 2 info panels × 2 header strips |
| Profile | 3 layouts (single page, tabbed, IC/OOC split) × 2 headers |
| Topic list, member list, board stats | 2 variants each |
| Ornament families | 4 |

Built once on top of the parts: theme spec, renderer, checks, preview, the 5-script JS layer and stock page styles.

### Hours estimate

| Work | Tracey's hours |
| --- | --- |
| Engine: theme spec, renderer, XML package, checks, mock renderer | about 20 |
| Foundation port, JS layer, stock page styles | about 15 |
| 35 parts at about 1 hour each | about 35 |
| Preview, fine-tune controls, AI brief reader | about 20 |
| Site: accounts, payment, downloads, QA queue, edits | about 15 |
| Landing page and template move | about 5 |
| Beta: 5 to 10 boards, fixes | about 20 |
| Total | about 130, plan for 14 to 16 weeks |

The Complete tier adds about 30 hours.

### Schedule

| Weeks | Work |
| --- | --- |
| 1 to 3 | Theme spec, renderer core, check suite, mock renderer, Foundation port. Quiet landing page and waitlist (Cloudflare Pages, Kit). |
| 4 to 7 | The 35 launch parts, JS layer, stock page styles |
| 8 to 10 | Preview, fine-tune controls, AI brief reader. Beta starts with 5 to 10 real boards. Up to 3 free skins go out. Promotion begins. |
| 11 to 14 | Hub: accounts, Templates section, wizard, tiers, payment, library, edits, QA queue, update notices, Commissions order form. Beta fixes. Fix the library, not the outputs. |
| 15 to 16 | Launch with Core and Core + Posting |
| about 20 | Complete tier: webpages, specialty templates, stat/rank system |

Add-on generators (posting templates, install guide PDF, field sheet, image size guide) are built alongside weeks 8 to 14. The AI layer covers brief to spec, image palette extraction (local fallback when the AI declines an image), reference skins for mood only, the ACP screenshot field reader and edit requests to spec changes.

## 16. The Jcink test board

Test board: parrishrepository.jcink.net. Tracey has ACP access. It is a free board with ads (section 10). Log in at least monthly so Jcink's 60-day inactivity rule never applies.

Use it for:
- Capturing real Jcink page output for every template, native element and stock page. The mock renderer and the preview copy this, so previews match real Jcink.
- Capturing realistic sample content for previews
- Testing every library release before buyers see it
- A fresh Foundation export
- Beta installs

Do not use it for live per-buyer previews. Jcink has no admin API, scripting the ACP is fragile and may break Jcink's rules, and it would expose previews publicly.

## 17. References

### Private reference repo (Tracey, 2026-12-08)

This repo (`musewith`) is public on GitHub, so nothing private goes here. `tntrahan/musewith-reference` is private and holds Ebon Ash and `inspiration/`: screenshots of other designers' skins that Tracey shares, so sessions learn what buyers love and what styles the builder must reach. Its `inspiration/NOTES.md` lists what they teach and the builder capabilities they point to. Rules (its CLAUDE.md has them in full): never recreate any of those skins or their distinctive pieces, learn the technique and build our own version, and never copy a file from there into this repo or anything public, and never name those skins or their creators here. Attach it with the add_repo tool when a task needs it.

### Reference skins in this repo (`reference/`)

Exact copies of Tracey's own files, uploaded 2026-11-29. Read these, never Drive's text conversions, which add escapes and break emoji.

- `reference/foundation/`: Foundation, the base library. Board wrapper, stylesheet, all 12 templates, screenshots. Port this.
- `reference/sunshine-summertime/`: an unfinished hobby skin, screenshots only. Tracey's own, fair to learn from and use.
- Ebon Ash code and training report: in the private repo `tntrahan/musewith-reference` (`ebon-ash/`), moved there 2026-12-08 because this repo is public. Attach that repo to a session to read it. **Exclusive to its client (Cole).** Learn techniques and pitfalls from it. Never copy its design, layout or distinctive features into the library.
- `reference/jcink-default/`: Jcink's default skin from its wiki (templates XML, all 11 templates as the wiki shows them, stylesheet 1.0.2), saved 2026-12-05. The default wrapper is in `reference/jcink-wiki/jfb-skinning-board-wrappers.txt`. Jcink publishes no default profile template.
- `reference/notes/skin-anatomy.html`: map of everything Ebon Ash changes from Jcink's default, in eight layers (look settings, page shell, templates, native elements by script, stock pages, board data features, extra pages, fixes), and what a drag and drop editor needs (Tracey asked 2026-12-05). Published privately: https://claude.ai/artifact/AbMz8BEuWKwt1HNLL5UBMu
- Foundation Nocturne: the dark scheme lives in Foundation's wrapper script. No separate Nocturne files arrived yet.


- jcink-skin-builder skill: platform reference, native element JS patterns, pitfalls, verify_balance.py, contrast_check.py. Its rp-forum-design.md reflects one client's choices. Treat those as options, not defaults.
- Jcink macro docs: jcink.com/wiki/jfh-html-templates and jcink.com/wiki/member_legend
- Original plan doc (Nov 27 planning session): https://claude.ai/artifact/NYg7WzXHyZh2WLBZYVHNaL

## 18. Open items

- Block editor (Tracey, 2026-12-05): buyers with no coding experience arrange any component, worth $50 or more. Decided 2026-12-05: start with the post row and mini profile, use slots (not free placement), and keep today's parts as layout starting points. Buyers pick a starting point per component, then arrange pieces in its slots. This reverses "a part is a whole template picked from a list." Mini profile, post header, profile and member list slots done (section 13, "Slots and blocks"). Settings per piece done 2026-12-05 (section 13). Rows and nudges done 2026-12-05 (section 13). Page zones first step done 2026-12-05 (section 13). Web Awesome panel done 2026-12-05. Phone mode done 2026-12-06. Left side, right side and footer zones done 2026-12-06. Zones on every header done 2026-12-06. Headers, menus, forum rows, topic rows and board stats as pieces, drag handles, color find, gradient editor and cover backs done 2026-12-06. Category heads done 2026-12-06. Every element styled and moved (Style things) done 2026-12-06. Placement grid pilot (Foundation forum row, Hero header) built 2026-12-07. Words toolbar, usability fixes, sidebar search done 2026-12-07. Grids on every spot and picture shape and size done 2026-12-07. Editor rebuild done 2026-12-08. Free placement (F0 to F10) done and merged into `main` 2026-12-08 after Tracey approved (section 13, "Free placement").

- Whether Tracey wants a separate tool for her own commissions beyond the order form
- Final prices for tiers, layout-change fee and add-ons. Revisit as buyer choices grow: custom skins sell for $200 to $300.
- Founding-buyer offer details and support channel (likely Discord)
