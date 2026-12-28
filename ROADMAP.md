# Musewith Roadmap

What's done, what's next, and what Tracey can do while Claude writes code. No dates. Work top to bottom.

> **Where things are**
> - Another LLM or agent picking up? Read `AGENTS.md` first.
> - ▶ NOW (2026-12-28): template maker checkout is built on `dev` ($5 per template, Stripe Managed Payments). Tracey: the steps in `reference/setup/stripe.md`, test a member list on the board, then say when to merge. The maker is linked from the home page and the Skin Builder info page, still noindex until launch. Nothing links to the live Skin Builder tool. Later: S15 and S35 still fail only on GitHub.
> - The template maker. Built (TM1 to TM6, with starting layouts and the six free post templates as starts), at /templates/maker/, live on main for your test at musewith.app/templates/maker/, not linked and noindex until you say so (2026-12-20: not before Stripe). Post templates now show inside a sample post when you look at them. Next: the install guide paste spots (wait for the paid package). The shape creator (SH1 to SH4) is done. Sort, Search, Group buttons and Tabs are built and scoped to the nearest list box, and the 2026-12-20 audit fixes are done on dev (sort direction, box copy, live words, focus kept, drop target mark and leave-list note, wide entries window, working look preview, phone fence). Editable widget words, Sort option words, inline bold and italic in buyer words, and per-piece fill, gradient, corners, padding, line height and letter spacing are built (2026-12-20). Follow-ups built (2026-12-20): template files, wide entries search, paging, row copy and spreadsheet import, 13 free page starts, Copy look and Paste look with multi-select Line up tools, multiple local copies and saved Undo history, contrast and long-word advice, sample page preview with Test with long words, one sort option per piece, borders, shadows and button hover looks, plus custom border colors and border styles (solid, dashed, dotted, double, groove, ridge, inset, outset) on pieces, boxes and buttons. Placement got finer and Canva-like (2026-12-20): 48 fine columns so pieces can sit on half columns and Center exactly, smart pink guides to the page middle and other pieces, four corner resize handles, Place Left/Center/Right for one piece, and old 24-column saves upgrade on open. The shape starts gained Circle, Triangle and Line, and Folder tab and Manila folder are now clearly different (2026-12-21). The shape starts gained 14 more: Scalloped circle, Scalloped square, Postage stamp, Heart, Leaf, Cloud, Flower, Blob, Sparkle, Shield, Chevron, Soft box, Pill and Diamond (2026-12-22). Folder tab is removed from the shape starts (2026-12-23). The Skin Builder's pictures get Choose your own frame in Style, Picture, with the same starting shapes and point editor as the maker's Your own frame (2026-12-23). Postage stamp is now a square with five round perforations down each side (2026-12-23). The template maker's main background gets its own width, height, padding, corners and borders, and every piece, box, button and the main background can give each border side its own color, width up to 50 px and line type (2026-12-23). The Skin Builder's guides are pink 2 px lines for box and piece edges and middles on both axes, like the maker's (2026-12-21). Paste safety, per-piece fonts (any of the 68 on any text piece), full button controls on Link, Profile and Message buttons with button starts, and a piece audit of every piece (inner chip, search, sort, group button and tab controls, plus bars, facts labels, divider line and picture corners) are built on `dev` (2026-12-24) and checked in the preview browser. Unnamed templates get their own prefix. Framed picture is built on `dev` and `main` (2026-12-24): one picture per list entry with a frame PNG linked from the buyer's image host laid over it, the opening found from the PNG's transparency or set by hand, cover or contain fit, no uploads. Pre-release audit items 1 to 15 are built on `dev` and `main` (2026-12-26): negative layers, picture height, layers across boxes, true stacking in the edit view, local copy on saved open, draggable frame opening preview, whole-template prefix hash, page copy and help, collapsed side panel sections, Save name field and size note, list key pruning, multi-select group move, picture drop target note, framer polish and small fixes. The edit view now draws list entries at their real width with the list tools, matching "See it as it will look" (2026-12-26, Tracey's face claim report). The maker's UX refactor is on `dev` (2026-12-26): preview and phone hide both sidebars, phone stacks wrapped headings without overlap, Get the code opens in a modal, the editor locks to the viewport with independent panel scrolling, the toolbar is one row with a File menu and Edit, Preview and Phone control, the Inspector has Element, Look and Checks tabs, the Add drawer has a search and two-column icon tiles with no repeats, the piece toolbar has labels and tooltips, and the start screen has a two-column launcher with preview thumbnails. Release gates stay open: Tracey's real Jcink paste test, install guide paste spots, Stripe and payment gates, credit removal, links, beta and noindex removal, full suite, e2e and `/api/made` under `wrangler dev`. Plan and progress: `docs/template-maker-plan.md`. Your test notes from 2026-12-10 are fixed and live on `main` (merged 2026-12-12): Split Cover pictures show, page zones are back (sides, above and under the header, footer), maker sizes in pixels, a maker toolbar (turn, layer, copy, remove) with smooth turning, and a picture dropped on a drawn shape is framed by it in both tools. Test them on the live builder and maker.
> - Parked until Sunday 2026-12-13: the canvas heads (cat_head, subf_head, redirect_row, topic_list_head, memberlist_head). Approach in `docs/decisions-log.md`, "Canvas leftovers".
> - Working branch: **`dev`**. All new work and test skins are here. `main` holds only what you approved.
> - Test on the live builder: https://musewith.app/skin-builder/preview/. Test list: https://claude.ai/artifact/7mnoU8MRDV4xWfxqTqVSia. (The old review gallery is retired, 2026-12-05.)
> - Test skins: you test in the live builder now. The old test skin files were removed 2026-12-05 (still in git history). `samples/foundation-port.xml` stays for the capture workflow. To get a fresh file for the test board, ask for one: `npm run build:skin -- <spec> samples/<name>.xml --test`.
> - Free templates: a separate session builds them in `templates/`. Its starting prompt is `reference/handoffs/free-templates-session.md`. Round 1 is done: 15 templates, listed in `templates/README.md`. Each folder has a `preview.png`.
> - Editor rebuild done and live (M0 to M8, merged into `main` 2026-12-08 after your approval). How it works: `docs/editor.md`.
> - Free placement editor done and live (F0 to F10, merged into `main` 2026-12-08 after your approval). How it works: `docs/editor.md`.
> - Waiting on you: test the Canvas cards groups (cz1 to cz9, cl1 to cl5) in the test list on the live builder. Notes become scenarios.
> - Library breadth done and live (all 11 parts merged into `main` 2026-12-08 and 2026-12-09). Test them from the "New library parts" group (lp1 to lp11) in the test list.

**How to use this file**
- **▶ NOW** marks the current step. Finish it before starting the next one.
- "Tracey, meanwhile" lists jobs that don't block Claude. Pick any of them while code is being written.
- New idea mid-task? Add it to **Parked ideas** at the bottom and get back to ▶ NOW. Parked ideas get reviewed between phases.
- Claude updates this file in every session: checks items off, moves ▶ NOW, adds what was learned.

---

## Phase 0: Setup

- [x] Discovery and decisions (master doc: `CLAUDE.md`)
- [x] Jcink and other host rules review
- [x] Name: Musewith. Domain `musewith.app` bought.
- [x] Private repo, business Gmail, email routing
- [x] Reference skins in the repo (`reference/`)
- [x] Stripe Managed Payments approved (account set up 2026-11-29 with "Accept online payments" and "Simplify digital sales". Product category: downloadable software. Stripe's agent prompt saved in `reference/stripe/` for Phase 4. Cleared 2026-11-29. Products get created in Phase 4, once prices are set.)
- [x] Cloudflare linked to the repo: project `musewith`, production branch `main`, no build command, deploy command `npx wrangler deploy`. Then add the custom domain `musewith.app`. Placeholder page in `site/` (merged 2026-11-29). Live at musewith.app (2026-11-29).
- [x] Kit account created (free plan, 2026-11-29)

## Phase 1: Engine and Foundation port

- [x] Theme spec, uniqueness score, first checks
- [x] Foundation stylesheet split into a shared base plus one stylesheet per section
- [x] Foundation templates become library parts, with slots for board name, tagline, staff list and custom fields
- [x] Token-to-CSS generator: light and dark themes, per-theme group colors, fonts, 12px floor
- [x] Renderer: theme spec in, wrapper plus stylesheet plus 12 templates out (`samples/foundation-port.xml`)
- [x] Macro catalog built from Jcink's wiki, plus checks: macro whitelist, custom field scope, attribute safety, required Jcink pieces
- [x] XML packager: rebuilds Tracey's Foundation and Sunshine exports byte for byte
- [x] Banned scripts check: no fetch, no hidden iframes, no polling
- [x] Mock Jcink renderer: capture skin, page assembler, screenshot script (proven on a hand-made page)
- [x] First real captures from the test board: 8 guest pages covering all 12 templates (`reference/captures/`)
- [x] Screenshot review of the Foundation port from real captures, both themes, 3 widths, with the ad showing. Rendered contrast: 0 failures on all 8 pages after three fixes (profile tags, footer links, topic title bar separators).
- [x] Phone ad check: on free boards, Jcink's ads don't render on phones with a desktop skin. They leave a blank space. Known Jcink bug, outside our control (Tracey, 2026-11-29). Merged into `main` 2026-11-29.
- [ ] Find which part of the capture wrapper Jcink rejects on import ("does not appear to have a valid Stylesheet"). The templates-only capture skin works meanwhile.
- [x] Milestone: Foundation port matches the original in both themes, on phone and desktop. Merged into `main` 2026-11-29.
  - [x] Round 1 (desktop): dark mode lost the background dimming, and the mini profile showed an empty box with fields unmapped. Both fixed. Cards are see-through again, matching Foundation. Test board fields mapped.
  - [x] Layered name in post headers: the faded text behind the name came from custom field 1, so it vanished when fields were unmapped. It now falls back to the member's name, so the effect always shows.
  - [x] Round 2 (desktop, index bottom): the large page panel was near-white in light, hiding the white border line. Foundation tints it with the background color in light and the card color in dark. Fixed with a per-theme panel color.
  - [x] Found by the new rendered contrast check: the Register button (logged-out view) had brown text on green in both themes. Fixed.
  - [x] Round 3 (desktop, topic view, dark): dividers were grey instead of gold, cards sank instead of lifting, avatar ring and slate text used the wrong colors. Cause: the dark theme mapping. Fixed with card and strong-border colors and Foundation's exact dark values. A new compare tool now checks a port against the original, element by element. Light was already correct.
  - [x] Four of Foundation's colors fail readability, so each moved the minimum needed: light green #727D71 to #636D62, light muted #777777 to #6A6A6A, dark slate #5F6B72 to #798389, dark muted #6B7498 to #777FA0.
  - [x] Round 4 (desktop): no inconsistencies found between the original and the port (Tracey, 2026-11-29)
  - [x] Phone check: nothing broken (Tracey, 2026-11-29)

**Tracey, meanwhile**
- [x] Export the full Foundation skin and upload the XML
- [ ] Fill the test board with realistic PG-13 sample content: several categories and forums, subforums, a redirect forum, topics with prefixes, multi-post threads, 4 or more member profiles across 3 or more groups, a few custom profile fields. No celebrity photos.
- [x] Apply for Stripe Managed Payments
- [x] Link Cloudflare, create the Kit account
- [x] Export Sunshine & Summertime
- [ ] Export Foundation: Nocturne (skin #3 on the test board) and upload the XML to `reference/`
- [ ] **Urgent, on your live boards:** remove the Recent Posts scripts from Foundation's profile and member list templates, and the online-status fetch from the member list header (see the bug list). They run hidden Jcink searches on every view, which risks Jcink's server-load rule.
- [x] Confirmed `total_topics` works on the live board

## Phase 2: Library parts (launch minimum)

Each part gets tested on the test board: both themes, phone and desktop, ads on and off.

- [x] Page shell: 3 nav styles (top bar, left sidebar, right sidebar)
  - [x] Top bar: Foundation's. New option: the bar stays on screen while scrolling, or scrolls away.
  - [x] Sidebar, left or right. Wide screens: its own column beside the board, so it never covers the ad. Under 1100px: a slim bar with a Menu button, and the sidebar slides over the page. Works by keyboard. The breadcrumb moves under the ad. Rendered contrast: 0 failures, both themes.
- [x] Headers: none, slim, hero
  - Slim: one band with name, tagline and search. Optional thin photo strip above it. Text never sits on the photo.
  - Hero: large photo with the name on a solid panel, so any photo stays readable. Without a photo it shows a blend of the skin's accent colors. Options: name centered or left, search on or off.
  - Header photos dim in dark like the page background.
- [x] Tracey's test of the page shells and headers (passed 2026-11-29): import the three new skins. Check desktop and phone, both themes, logged in and logged out, ad showing. On a phone, open and close the sidebar menu.
- [x] Index: rows, cards, grid. 2 subforum styles (inline, list). 2 category heads (banner, line).
  - Same markup in all three, so a layout change only swaps the stylesheet. Shows a "New" tag on forums with unread posts, hides the last post on empty forums, and keeps description images inside the card.
  - Collapsible categories are left out for now. Jcink's collapse script needs exact markup that isn't documented. Parked.
- [x] Tracey's test of the index layouts (passed 2026-11-29, "a little dry and basic, an alright start"): import the three index skins. Check desktop and phone, both themes. Add a subforum with a name to see the subforum styles. Rows uses inline subforums and banner headings. Cards uses list and line. Grid uses list and banner.
- [x] Post row: 3 portrait styles, 2 info panels, 2 header strips
  - Portrait column (left or right), portrait banner, small icon with a "Character info" toggle.
  - Info panel: list (label over value) or chips. Header: layered (writer's alias faded behind the name) or plain ("written by" the alias). Signatures shown or hidden.
  - Banner shows the portrait sharp over a blurred copy of itself, since Jcink avatars are too small to stretch. Empty fields hide.
- [x] Tracey's test of the post rows (passed 2026-12-03, desktop and phone. Layouts feel basic, so 2 more stylistic ones are coming). Round 1 (2026-11-29): Portrait Column failed on phones. Info showed as a big block, and the faded name was cut off by the date. Fixed: on phones the portrait shows alone with "Tap for info", the date drops to its own line, and alternating is desktop only. Retest all three on a phone.
- [x] Profile: single page, tabbed, IC/OOC split. 2 headers (portrait beside the name, or banner).
  - Empty fields hide, including Jcink's "No Information". A shared script handles it.
  - "Played by" uses Jcink's linked parent account and hides on OOC accounts. Linked accounts switcher in the writer's section.
  - Tabbed: Character, History, The writer. History tab disappears when empty. Arrow keys move between tabs.
- [x] Tracey's test of the profiles (passed 2026-12-03. Layouts feel bland, so more stylistic ones are coming): import the three profile skins. Open your OOC profile and the linked Member Test profile. Check desktop and phone, both themes. Single and Split use the portrait header. Tabbed uses the banner.
- [x] Post row extras on the portrait column: alternate sides on every second post, and character info on hover. Hover also opens on keyboard focus. Phones and touch screens always show the info. Learned from Ebon Ash that Jcink prints posts side by side, our own design.
- [x] Topic list: 2 variants (Foundation's roomy rows, plus a compact list with pill or bracket prefixes)
- [x] Member list: 2 variants (Foundation's filterable cards, plus a directory table using Jcink's own search and sort)
- [x] Board stats: 2 variants (Foundation's block, plus a compact strip of big numbers)
- [x] Tracey's test of the topic list, member list and board stats (passed 2026-12-03): import the three skins. Open a forum, the member list and the index. Check desktop and phone, both themes. Round 1 (2026-11-29): Stats Strip had a hollow "d" in the heading on phones (fake bold, fixed everywhere) and an empty box in the number grid (fixed, the last row now stretches).
- [x] JS layer: pagination, postlinks, search bar, mark-as-read, account switcher. Also fixes Foundation's 7px "mark as read" text and hardcoded red "browsing" text.
- [x] Tracey's test of the JS layer, logged in (passed 2026-12-01): on a forum with 2+ pages, check the page numbers. Check Reply, New Topic and New Poll, Track/Email/Print, the forum search, "Mark this forum as read", and the account switcher in the top bar (desktop) and the phone menu. The switcher and multi-page markup are built from a live board's class names, not our captures, so this test matters.
- [x] Scroll to top and bottom buttons in every skin, stacked above the light and dark switch (Tracey's suggestion, 2026-11-29). Extra space at the page bottom on narrow screens keeps Jcink's copyright clear of them.
- [x] Stock page styles: User CP, private messages (inbox and reading), search results. Every bar and row uses the skin's colors. User CP stacks on phones. Captures from Tracey, 2026-11-29 (security key and email scrubbed).
  - Calendar: done (capture from Tracey, 2026-11-29). Day cells, today outlined, events as chips, short day names on phones.
  - [ ] Calendar events: event markup not seen yet. Tracey adds an event on the test board and captures the calendar. Claude checks the event chips against it.
  - [ ] Shop: Tracey sets one up in the ACP and captures it. Claude styles it in `library/base/stock.css` with the skin's colors, then a gallery shot and a test board check.
- [x] Forum images (decided 2026-11-29): fixed frames so no image ever scrolls. Styles none, thumbnail, banner, square tile. Shapes wide, landscape, square. Keep-in-view top, center, bottom. The JS layer moves the first description image into the frame and hides broken ones. Free to change after purchase. Foundation's scrolling index fixed the same way. Built: shared frames in `library/base/frames.css`, JS step 7 in `native.js`, settings in `tokens.forumImages`. Test skins: index-rows (square thumbnail), index-cards (wide banner), index-grid (landscape tile, top in view).
- [x] Tracey's test of forum images (passed 2026-12-01): in the gallery first, then on the board. Paste an image into a forum's description (any size), and try a broken image link. Round 1 (2026-11-29): Foundation's index on phones had description text spilling over the counts. My image change removed its scrolling but left an 80px height cap. Fixed. Its category heading also ran off the screen. Fixed.
- [x] Page numbers (Tracey, 2026-12-01): they wrapped after 2 or 3 boxes because Jcink puts them in a cell only 20% wide. Now the page bar is one flexible row on desktop, and on phones the "Pages" label sits on its own line, so 6 boxes fit per row. Tested with 12 pages in both themes at 375, 768 and 1280px.
- [x] Forum image size (Tracey, 2026-12-01): Foundation's banner showed a 900 x 300 image huge, because the frame shape defaulted to landscape (4:3). Shape now has "auto": banners are wide, tiles landscape, thumbnails square. Wide is now 3:1 (was 8:3), the common forum banner size. Upload guide says 1200 x 400.
- [x] Tracey's logged-in test, round 1 (2026-12-01): Reply, New Topic, New Poll, attach poll, Track/Email/Print, mark as read, account switcher (top bar and New Post) and forum images all pass. Forum search only matches whole words. That is Jcink's search engine, not the skin.
- [x] Stock pages, round 1 (Tracey, 2026-12-03): User CP and calendar pass. Fixed: inbox and open messages ran wider than phones (now one card per message, sender details beside a small picture). Search form and results as posts ran off the screen on phones (now one column). The search "please wait" page showed light in dark mode: it has no wrapper, so it now follows the device's light or dark setting. Phones had no search box when the header is hidden: both phone menus now have one. Foundation's subforum links wrap on phones instead of scrolling sideways. The forum's sort bar no longer runs off the left edge.
- [x] Review gallery: new check for anything too wide for the screen or trapped in a sideways scroll. The gallery now also shows Jcink's stock pages (User CP, inbox, open message, search form, results, calendar) on foundation and slim-sidebar-left.
- [x] Stock pages, round 2 (Tracey, 2026-12-03): the "please wait" box was pushed to the left. Centered again. Search results shown as topics stacked every cell and lost their colors on phones. Each topic is now a card with its title, forum, starter and last post. The gallery now shows that results view too. The "please wait" page still can't follow the member's saved light or dark pick, since it has no wrapper and runs no skin script. It follows the device's own setting.
- [x] Tracey's test of the stock pages, logged in (passed 2026-12-03): User CP, inbox, an open PM, a search with results, and the calendar. Both themes, phone and desktop.
- [x] Ornament families: Botanical, Celestial, Art Deco, Minimal line. Each skin gets three SVG motifs (divider, heading mark, card corner) built from family, seed and detail level. Amount sets where they show: light = dividers, medium = + marks, heavy = + card corners. They fill with the skin's own colors in every theme.
- [x] Ornament placement pass (2026-12-03): dividers run the full width of their spot, motif centered, lines fading to both edges. They replace the plain underline on the board stats, topic list, member list and profile headings. Card corners are smaller (24px, 16px on phones) and card text is inset past them. A new gallery check flags any corner touching text and any off-center divider. Swept all 16 test skins with heavy ornaments: 0 problems.
- [x] Tracey checked the ornaments in the gallery (passed 2026-12-04).
- [x] 2 stylistic post rows (2026-12-03): Editorial (centered headline, kicker, byline, drop cap, portrait and fact box beside the text) and Dossier (side card with photo corners, a group stamp, dotted-leader facts, a "File" tab). Gallery skins: post-editorial, post-dossier.
- [x] 2 stylistic profiles (2026-12-03): Magazine cover (big portrait over a blurred copy, name and facts on a panel like cover lines, About and History as the feature with a side column) and Dossier file (matches the post row). Gallery skins: profile-cover, profile-dossier.
- [x] Ornaments on topic pages (2026-12-04): Tracey found none. Only heavy amounts had a faint corner on each post. Added a divider between posts for every amount and every post row, and an "end of post" gallery shot so it shows.
- [x] Dossier tabs (2026-12-04): longer, with a name. Post rows read "Entry | No. <post id>". Profiles read "<group> | No. <member id>".
- [x] Gallery shoots each test skin only on the pages its part changes (2026-12-04).
- [x] Corner ornaments (2026-12-04): Tracey could not find them. They were 24px, thin and faint. Now 36px (24px on phones), bolder lines, in the skin's accent color. At heavy amounts posts get a narrow frame band for the corners to sit in. The ornament check now ignores text that is clipped out of view.
- [x] Dossier tabs shaped like a manila folder tab (2026-12-04): slanted sides, rounded top, on a rule in the same color.
- [x] Corners, post dividers and folder tabs passed (Tracey, 2026-12-04).
- [x] Buyers pick where ornaments go (Tracey, 2026-12-04). Five switches: header divider, heading dividers, post dividers, heading marks, and corners per kind of card (forums, posts, profile, topic list, member list, board stats). A look setting, free to change after purchase. The amount still works as a quick preset until the buyer picks spots. Different spots now count toward the uniqueness score. Gallery skin: orn-picked (post dividers, heading marks, corners on posts and the profile only).
- [x] orn-picked passed (Tracey, 2026-12-04). `dev` merged into `main` the same day, with the templates page.
- [x] 2 stylistic layouts for each remaining component (2026-12-04). Every one has buyer options and passes the gallery checks.
  - Index: Table of contents (chapters, entry numbers, leader lines) and Magazine features (wide bands, image on one side). Gallery: index-contents, index-feature.
  - Topic list: Notecards (index cards in a grid, ruled lines optional) and Timeline (threads on a vertical line). Gallery: topic-cards, topic-timeline.
  - Member list: Portrait wall (framed portraits with name plates) and Playbill (a theater program cast page). Gallery: members-portraits, members-playbill.
  - Board stats: Gazette (newspaper figures and ruled columns) and Medallions (each figure in a round or diamond badge). Gallery: stats-gazette, stats-medallions. The gallery now shoots the stats block too.
  - Header: Split cover (image on one half, name on a solid half) and Arched window (image in an arch, circle or oval). Gallery: header-split, header-arch.
  - Navigation: Icon rail (labeled icons in a narrow column, name set sideways, icon grid on phones) and Bookmark ribbons (links hang like ribbon bookmarks). Gallery: nav-rail, nav-ribbons.
  - Broken avatars in the new member lists hide themselves instead of showing the browser's broken-image icon.
- [ ] Still open (Tracey, gallery first): review the 12 new layouts above. Import only what the mock can't show: the account menus on nav-rail and nav-ribbons while logged in.
- [x] Review gallery and automatic checks. `npm run gallery` photographs every test skin on the captured pages (desktop and phone, light and dark, mock ad) and checks contrast and the ad on every shot. GitHub Actions runs it on every library push to `dev` and saves the gallery on the run. Faster testing: review the gallery first, then import only what the mock cannot show (logged-in views, real ads, tapping menus and toggles).
- [x] Free templates round 1 (2026-12-01): 3 face claim lists, 3 member directories, 3 post templates, 3 rules pages, 3 guidebooks. Each type uses three genres (urban fantasy, modern, high fantasy, historical, sci-fi, post-apocalyptic). All pass contrast, 12px floor and phone width checks. Index: `templates/README.md`.
- [ ] Tracey's review of the 15 free templates: look at each `preview.png`, then paste the ones you like on the test board. Pages go in Webpage Maker. Post templates go in a post.
- [ ] Free holiday templates, before Christmas (Dec 25, 2026). Built: Hearthside (cozy post, 2026-12-02), Mistletoe (romantic post for two), Jinglehoof (playful reindeer post) and Evergreen (Christmas face claim that turns basic by deleting `is-holiday`), 2026-12-04. All in `templates/`. Tracey: test them on the board, then post on directories in time for December threads. RPG-D forms for Hearthside and Parlour: `templates/post-templates/<name>/rpg-directory.txt`, with 700px screenshots (`screenshot-700.png`). Fill the PASTE- spots. Fixed 2026-12-04: Evergreen's search and sort broke in a post because Jcink turned `b)` in the script into a smiley. Same fix in every face claim, directory and tabbed guidebook. Repost Evergreen in thread 24 to retest. Fixed 2026-12-05: directory searches failed in posts when a skin forced cards to show, Veilbound and Fine Print lost their minus sign (Jcink turns `\` into `&#092;`), and Evergreen showed `&#183;`. Repost Wayfarer, Veilbound, Fine Print, Evergreen and Parlour from fresh code to retest. Also fixed 2026-12-05: Jcink turns `(c)` into ©, which broke the three directories' scripts. Repost Wayfarer, Manifest and Neighborhood again. Wayfarer confirmed working 2026-12-05 once posted with the full editor (Quick Edit doesn't start scripts). A page refresh after Quick Edit also works, confirmed on Veilbound 2026-12-05. All fixed templates tested on a real board 2026-12-05. Merge waits for the other session's site work, so both go to `main` together. READMEs now say to delete comments before posting. Credit links now point to musewith.app (2026-12-04), on the site too. Template pages redesigned 2026-12-05: on desktop the directions sit in a sidebar beside the preview and code, as four plain text tabs with a colored underline (Features, Paste, Edit, Fonts and credit). No boxed tabs or side stripes, per the AI flags doc. Features shows search pills that link to the index search. Directions shortened to Tracey's outline, with copyable snippets for adding groups, claims and directory entries. On phones the tabs sit below the code. Tracey: look at a template page on desktop and phone.

**Tracey, meanwhile**
- [ ] Test each part as it lands (Claude installs test skins you switch between with the skin selector)
- [ ] Save the logged-in-only pages (UserCP, PM inbox) from the browser for stock page styling
- [ ] Draft word lists for brief suggestions (vibe words, genre words), our own, not copied

## Phase 2.5: Site first (Tracey, 2026-12-04)

The free templates bring traffic, so this site work moves ahead of Phase 3. This reverses the build order: accounts were a Phase 4 item.

- [x] Accounts, copy counter and problem reports, built 2026-12-04 on `dev`. Tested on a local server: login links, saving, copying, the numbers page and account deletion all work, at phone and desktop width.
  - Accounts: Continue with Discord or Google. Joining is the waitlist. The account page lists saved and copied templates, with log out and delete.
  - Save for later on every template page. Logged-out visitors join first, then come back and it saves.
  - Copy counter: every press of Copy code counts. Your numbers page, musewith.app/stats/, shows copies, copies in the last 30 days, members who copied and saves.
  - Problem reports: "Something wrong?" on every template page opens an email to hello@musewith.app with the template's name and page filled in.
- [x] Secrets in place and logins tested (2026-12-04).
- [x] Both client IDs added to `wrangler.jsonc` (2026-12-04). Policy stays signed "MuseWith", no personal name (Tracey).
- [x] Privacy policy (2026-12-04): Claude wrote it at Tracey's request, at `site/privacy/index.html` (musewith.app/privacy/ once merged). Linked from every footer and both join spots. Tracey: read it once and tell Claude anything to change.
- [x] Database ID added to `wrangler.jsonc` (2026-12-04).
- [x] Accounts live on musewith.app (2026-12-04). Both logins, Save for later and the copied list work. The secrets had gone into the Builds list. Setup guide fixed.
- [x] Real site layout (2026-12-04, on `dev`): top bar with tabs and the account link, a home page with the two offers and newest templates, a Skin Builder tab with the coming-soon note and the refund terms, contact and links in the footer.
- [x] Layout approved and merged to `main` (2026-12-04). Body font is now Open Sans (Tracey chose it over Raleway, replacing Inter).
- [x] All 19 free templates live on the site (Tracey, 2026-12-04). Holiday ones first, so they lead the home page's Newest templates.
- [x] Search over the whole template library, with type sections and jump links (2026-12-04, on `dev`).
- [ ] Still open (Tracey): look over the live site on your phone and desktop. Post about the templates where you like, now that copies are counted.
- [x] Free Lite Edits, first release (2026-12-06, on `dev`): a "Free Lite Edits" button on the six post templates opens an editor at `/templates/post-templates/<name>/edit/`. Visitors change colors, fonts and image frame sizes (and what stays in view), and uncheck pieces to take them out. No account, no AI, nothing leaves their browser except the copy count. "Remove the notes for me" is on by default. Reset puts it all back. The credit link can't be removed. Copies from it count in your numbers page under Lite edits. Kept out of search results while in beta.
- [ ] Tracey: try each post template's editor on your phone and desktop, then merge `dev` to `main` to put it live, and ask for beta testers.
- [x] Free Lite Edits for the other 13 templates (2026-12-06, on `dev`): face claims, directories, guidebooks and rules. Colors, fonts and pieces on all, picture sizes on Veilbound's banner and Manifest's cards. Evergreen shows its holiday colors first.
- [x] Seasonal effects (2026-12-07): 11 effects for any Jcink skin, each two blocks pasted at the bottom of the stylesheet and wrapper. All 11 live in the private Seasonal Effects artifact (https://claude.ai/artifact/GqDgp4yAdiYTyHSL6zCYMd), which stays the master copy. Your picks: free are Snowfall, Christmas train, Event countdown and Snow caps. For sale: Peeking reindeer, Twinkling lights, Falling leaves, Rising hearts, Fireflies, Peeking ghost and New Year fireworks.
- [x] Skin Filters section on the free templates site (2026-12-07, on `dev`): the four free effects at `/templates/skin-filters/`. Live sample board preview, one Copy button per block, a download, no Lite editor. The train's engine is hosted on musewith.app.
- [x] Holiday Effects bundle (2026-12-07): Twinkling lights, Falling leaves, Rising hearts, Peeking ghost and New Year fireworks in one zip with a Start here guide. Kept out of the repo, since it's paid. Advertised on Tumblr, sold through Ko-fi.
- [ ] Tracey: list the Holiday Effects bundle, Peeking reindeer and Fireflies on Ko-fi (terms are already on Ko-fi, and each guide points there).
- [x] Peeking reindeer and Fireflies packaged for Ko-fi, sold one at a time (2026-12-07). The reindeer zip includes the Openclipart reindeer for the buyer to upload.
- [x] Genre template bundles moved to Phase 4 (Tracey, 2026-12-08): they sell through MuseWith with Stripe, not Ko-fi, and unlock in the Lite Editor. The modern draft is done.
- [ ] Paid Custom Templates in the Skin Builder (Tracey, 2026-12-06). A "Custom Templates" button: pick a template type, then a free template as the base. The template shows in its spot in the preview (post templates in a post on the Topic page, page templates on a new sample Webpage Maker page in the skin's frame). Move, swap, add and delete pieces, plus frame shapes (shape changes stay paid). "Match my skin" fills colors and fonts from the skin. $5 as an add-on to a skin being built or already bought, $8 for the template code alone. Needs each template split into pieces, like the skin parts. Post templates first.
  - [ ] Blank page creator (Tracey, 2026-12-10): add boxes, fill them from a drawer of pieces sorted by template type. Every piece drops anywhere, so one page can mix kinds (a member list that is also the face claim and occupation list).
  - [ ] Custom shape creator in the template maker and the Skin Builder (Tracey, 2026-12-10): blank shapes the buyer draws and adjusts, then styles. Robust, not just presets.
  - [ ] ▶ NOW Plan approved 2026-12-10: `docs/template-maker-plan.md`. Shape creator SH1 to SH3 first, then the maker TM1 to TM6. The template maker releases on its own, while the full Skin Builder keeps going.
  - Order (Tracey, 2026-12-10): starts once the canvas leftovers are merged into `main`. Plan first, then build.
- [x] Affiliates (Tracey, 2026-12-09, on `dev`): footer row of affiliate buttons (RPG-Directory, jCodes, She Returns) with a "Request affiliation" link to `/affiliates/`. That page has our buttons (88x31 and 100x35, light and dark) and icons (100 and 50) from the brand colors, each with copy code, and a members-only form: name, site link, button link, note, and two checkboxes for the rules. Requests are kept and listed on /admin/, and emailed to the inbox in `AFFILIATE_EMAIL_TO`.
- [ ] Later, Tracey (email is off for now): in Cloudflare (Workers, musewith, Settings, Variables and Secrets), add the secret `AFFILIATE_EMAIL_TO` with the Gmail that hello@musewith.app forwards to. Then ask Claude to turn on the `send_email` line in `wrangler.jsonc`. Until then, check requests on /admin/.

## Phase 3: The Skin Builder

- [x] Idea to scope (Tracey, 2026-11-29), done by the block editor and the editor rebuild (2026-12-08): drag and drop on the live preview. The buyer drags parts around a mock Jcink board: move the sidebar to the other side, drop a different header or post style into place, drag a forum image style onto the index. Each drop swaps a part pick or option, so every result is still built from tested library parts and passes the checks. Builds on the preview and fine-tune controls, so it comes after them.
- [x] Live preview, first version (2026-12-04, on `dev`): musewith.app/skin-builder/preview/ once merged. Not linked from the menu yet. Pick any of the 37 example skins, then a page (index, forum, topic, profile, member list), light or dark, desktop or phone. It is built by the paid skin's own code, and a test proves every page matches the paid skin. Watermarked, class names scrambled fresh on each view, right-click and copy blocked. The page script is 17 KB.
- [x] Owner tools (2026-12-04, live). Owner login fixed by Tracey (2026-12-05): a Members page (musewith.app/admin/) to search members, ban or unban, and give a discount by percent, permanent or with an end date. Discounts show on the member's account page and apply at checkout once it exists. Owner links (Members, Template numbers, Skin preview) show only on your account page. Footer now sits at the bottom of short pages. Template credits now read "designed by Parrish", linked to musewith.app, in all 19 templates, their READMEs and the RPG-Directory forms.
- [x] Skin Builder notes 1 to 6 merged to `main` (2026-12-04).
- [x] Sample topic shows 3 posts (2026-12-04, on `dev`): the preview and gallery add two Lorem ipsum replies to the one-post sample topic, so ornament dividers and alternating posts show between posts. A real multi-post thread on the test board, then a recapture, still makes it better.
- [x] Template directions (2026-12-04, on `dev`): only HTML comments need deleting in a post. CSS comments stay hidden.
- [ ] (Tracey): work through the test list of every change since 10pm Dec 3: https://claude.ai/artifact/7mnoU8MRDV4xWfxqTqVSia. It has steps for each, and filters for phone, desktop and the test board. Send notes on anything that fails.
- [x] Fine-tune controls, first version (2026-12-04, on `dev`): a panel beside the preview (under it on phones). Board name and tagline, every layout part and its options, colors for the theme on screen with live readability warnings and a Fix button, fonts from a list of 68 Google Fonts, text size, corners, borders, shadows, spacing, ornament style, detail and spots, forum images. Undo all changes. Changes stay in your browser only. Saving comes with accounts in the builder.
- [x] Preview links (2026-12-04, on `dev`): sample links in the preview now open the matching sample page (index, forum, topic, profile, member list). Any other link shows a short note: "This link works on your real board."
- [x] Account lists (2026-12-04, on `dev`): pick boxes, Remove selected and Clear all on Saved for later and Templates you copied. Removing a copied template only hides it. Copy counts stay.
- Install guide and the Commissions page moved to Phase 4 (2026-12-08 review), so each lives in one place.
- Skin Builder notes from Tracey (2026-12-04), worked one at a time in this order:
  - [x] 1. Only base skins in the Skin menu (`library/bases.json`). Foundation is the only base for now, so its name shows instead of a menu.
  - [x] 2. Fonts per section: 9 spots (board name, navigation, category headers, forum titles, topic titles, names on posts, post text, profile names, member list names), each with "Keep the skin's font" or any font from the list.
  - [x] 3. Roundness per corner: pick a kind of box (10 kinds), then four corner sliders. Corners left alone keep the skin's roundness. A button puts a box back to the skin's corners.
  - [x] 4. Drag and drop, first case: "Move things" in the preview drags the hero header's board name box anywhere in the header (or use the Positions sliders). Desktop only. Phones stack it as usual.
  - [x] 4b. More movable boxes: retired 2026-12-08 (decision D1). Grid cells and Place freely replace movable boxes in every spot.
  - [x] 5. At least 2 more ways to show subforums on the index. Done: tags (small rounded labels) and tiles (a box per subforum with its description). Every index layout offers both, Foundation too.
  - [x] 6. Readability problems become recommendations, not blocks. Fix opens a few choices instead of auto-fixing. Done: the panel says a fix is recommended, not required. Fix shows darker or lighter text, extra clear text, or a changed background, each with a small sample. "Keep my colors" closes it.
  - [ ] 6b. Checkout (Phase 4): list any readability advice and ask the buyer to confirm once.
- [x] Fine-tune: Background and panels (2026-12-04, on `dev`): background photo address, photo brightness and color per theme, and how solid cards and large panels are. A bad address shows a note and changes nothing.
- [x] Fine-tune: Member group colors (2026-12-04, on `dev`): a color per group, per theme. Add a group by its Admin CP number, or remove one. Groups 1 to 5 show Jcink's usual names.
- [ ] Topic prefixes and group theming: the spec stores prefix colors, a prefix style and a group theming choice (names or full), but no library part draws them yet. Needs the prefix HTML a buyer pastes into the ACP, plus part styles, before the panel can offer them.
- [x] Fine-tune: Member pictures (2026-12-04, on `dev`): for post, profile, member list and small pictures, pick a shape (square, rounded, circle, arch), a frame (none, thin, thick, double, floating), its color and what stays in view. Each starts as the layout's own look. Size stays with the layout.
- [x] Fine-tune: Themes (2026-12-04, on `dev`): light only, dark only, or both with a toggle, and which one opens first. A new theme starts from the other theme's colors, flipped, keeping each hue. A theme taken out comes back with its colors on the same visit.
- [x] Preview views (Tracey, 2026-12-05, on `dev`): Desktop, Tablet and Phone each draw the page at its real width (1280, 768, 375px) and shrink it to fit a smaller screen, so a phone shows the true desktop skin. Zoom in shows it full size with scrolling.
- [x] Panel by area (Tracey, 2026-12-05, on `dev`): tabs on desktop, folding areas on phones. Whole skin, Header and menu, Index, Topic list, Posts, Profile, Member list. Shared controls say what else they change.
- [x] Brief form, first version (Tracey, 2026-12-05, on `dev`): musewith.app/skin-builder/brief/ (not linked yet). Skin and board names, genre and vibe words (the only two needed), up to 6 mood images, colors, fonts, themes, up to 3 skins you like (mood only), notes. Mood images never leave the device: the page picks each image's main colors, and a tap adds one to the palette. Saved in the browser for now.
- [ ] Brief, next: the AI reader that turns a brief into a starting skin (needs the Anthropic API key), then saving briefs to accounts.
- Testing notes from Tracey (2026-12-05):
  - [x] Ornaments did nothing on a skin that started with none. Fixed: picked spots always show.
  - [x] Split cover header with the Foundation top bar had no board links. Fixed: the top bar shows board links next to any header but Foundation's own. Added a "No navigation bar" checkbox (keeps a small line of account links).
  - [x] Empty field rows hide in every part (labels with no value).
  - [x] Forum image and small picture settings looked broken: the preview stayed on another page. Opening a panel area now moves the preview to its page. Foundation's staff pictures follow the small picture settings.
  - [x] Cards and grid tiles looked alike. Cards now put the image beside the words, two across. Grid tiles fill each tile with the image, words on a dark band. Every index layout can place the image: top, left, right, taking turns, center, bottom or behind the words.
  - [x] Merged to main 2026-12-05 (2be59bf): backdrop, nav spots, Centered and Two rows bars, theme switch spots and looks.
  - [x] Skin anatomy map (2026-12-05): Jcink default against Ebon Ash, eight layers. https://claude.ai/artifact/AbMz8BEuWKwt1HNLL5UBMu
  - [x] Block editor decisions (Tracey, 2026-12-05): start with the post row and mini profile, use slots, and let buyers pick a layout starting point per component, then arrange pieces in its slots.
  - [x] Block editor, first slot (2026-12-05, on `dev`): every post row layout's mini profile is a slot. Posts tab, under the layout: move pieces up or down (or drag with a mouse), take one out, add one (portrait, character name, writer's alias, member group, character facts, post count, links), or go back to the layout's own pieces. Gallery skins: blocks-foundation, blocks-side.
  - [x] Merged to main 2026-12-05 (fbe4921): block editor, mini profile slot.
  - [x] Block editor, post header slot (2026-12-05, on `dev`): every post row layout's header is a slot too (name, date, small portrait, group, writer's alias, post count).
  - [x] Merged to main 2026-12-05 (34b7eb0): post header slot.
  - [x] Block editor, profile slots (2026-12-05, on `dev`): every profile layout's sections (facts, about, history, the writer, all posts link) can be reordered, taken out and added. Cover has a slot per column. Gallery skin: blocks-profile.
  - [x] Merged to main 2026-12-05 (86b1255): profile slots.
  - [x] Block editor, member list slots (2026-12-05, on `dev`): Foundation cards, Portraits and Playbill entries. The Table layout stays fixed so its columns line up. Gallery skin: blocks-members.
  - [x] Block editor, your own pieces (Tracey, 2026-12-05: "a way for a buyer to add a block (a link, nav item, character fact/custom field)"). Done on `dev`: in every slot, "Add a piece" offers "Your own fact" (any custom field number plus the words to show beside it) and "Your own link" (words plus an address). Add as many as you like. Each layout shows them in its own style. A fact hides when its field is blank. Every navigation bar and header got a "Your links" spot too (Foundation's header puts them with its quick links). Links must start with https://, / or index.php. Gallery skin: blocks-custom.
  - [x] Block editor, looks for your own pieces (Tracey, 2026-12-05): each fact or link you add can use the layout's own style, or a pill, box, plain line (facts) or pill, button, plain text (links). Works in every slot, headers and menus too.
  - [x] Merged to main 2026-12-05 (ee225bd): your own facts and links.
  - [x] Block editor, settings per piece (2026-12-05, on `dev`): under a Character facts piece, "Which facts show, and their words" lets you untick a fact or type new words for it, piece by piece. Your own facts and links have an Edit button that reopens their form. The field sheet leaves out facts you hid everywhere. Gallery skin: blocks-custom.
  - [x] Merged to main 2026-12-05 (f06f555): looks for your own pieces, settings per piece.
- [x] Merged to main 2026-12-05: better color picker.
  - [ ] Tracey: new captures. An index with several forums that have images, and a forum page with subforums, several topics and a pinned topic.
  - [x] Navigation in 3 or 4 spots, not only the top bar, plus at least 2 more top bar layouts. Done 2026-12-05: top bars sit above or under the header, sidebars and the icon rail sit left or right, and any navigation can add a bottom bar of links on phones. New top bars: Centered and Two rows. Gallery skins: nav-centered, nav-tworows.
  - [x] Light and dark toggle: a few spots to pick from, and words, emoji or the buyer's own image or emoji. Done 2026-12-05: under Themes, "Toggle sits" (corner, navigation, header, page bottom) and "Toggle shows" (moon and sun, words, both, or your own emoji, word or image per theme). If the picked spot hides on a screen, the toggle floats in the corner there.
  - [x] Background and panels: build a gradient, upload an image, or no image at all. Done 2026-12-05: "Behind the page" picks photo, gradient or plain. A gradient has start and end colors per theme, straight or round, and a direction. "Try a picture from this device" shows it in the preview only. Real uploads come with saving to accounts.
- [x] Better color picker (Tracey, 2026-12-05). Done on `dev`: every color control opens a picker under it with a shade square, a hue strip, a hex box, lighter and darker steps, your skin's colors and your brief's mood colors to reuse with one tap, a contrast readout against the color it sits on, and "Pick from screen" where the browser offers it. Works with a finger, a mouse or the arrow keys.
- [x] Saving a skin to your account (2026-12-05, on `dev`): a "Your skin" row on the preview page. Name it, Save, Save as a new skin, open any saved skin from the list, Delete. Up to 25 skins. Your changes stay in your browser until you save, so logging in never loses them. Your account page lists your skins. Privacy policy updated.
- [x] Saving merged into `main` 2026-12-05 (c2c95df), after local checks and CI passed.
- [x] Button words and emoji (Tracey, 2026-11-30). Done 2026-12-05 on `dev`: Whole skin, Buttons. Each of Jcink's 15 buttons (New Topic, Add Reply, New Poll, Closed, Fast Reply, Topic Options, Add Event, Quote, Edit, Delete, Report, PM, Email, Website, Card) shows its words, your own emoji, or both. You can also change its words. Emoji-only buttons keep their words for screen readers. Free to change after purchase. Note: Foundation's mini profile PM link is part of the layout, not Jcink's PM button, so it stays as it is.
- [x] Board setup on the brief page (2026-12-05, on `dev`): a "Your board" section. Jcink plan, member groups by number with your names, categories and their forums, topic prefixes (Open, Closed, Private to start, rename, remove or add), and stats or ranks. "Add Mature" shows only for Premium boards. The builder's group colors list your group names and add each one in one tap.
- [x] Buttons and board setup merged into `main` 2026-12-05 (a21273d), after local checks and CI passed.
- [x] Custom field mapping, typed and guided (2026-12-05, on `dev`): list your board's fields on the brief page (one at a time, or paste a whole list). In the builder, Whole skin, Custom profile fields: each spot your skin uses picks one of your fields or "Not on my board". "Match my fields by name" fills in the obvious ones for you to check. The screenshot reader waits for the AI.
- [x] Field sheet (2026-12-05, on `dev`): Custom profile fields has a "Download field sheet" button. It lists the fields to make and the fields your board already has, with what each one holds. The skin's recommended fields are the ones its parts use, so the sheet doubles as the recommended set. It goes into the paid download in Phase 4.
- [x] Field mapping and field sheet merged into `main` 2026-12-05 (db26ef8), after local checks and CI passed.
- [x] Pieces in rows, moved up, down and side to side (Tracey, 2026-12-05: "Each little piece of every component should be able to move up, down, and side to side"). Done on `dev`, in every spot (mini profile, post header, profile sections, member list entries, header and menu links). In the panel, each spot shows its pieces in rows. ↑ and ↓ move a piece to the row above or below, ← and → move it within its row. Each row lines up left, center, right or spread out. Pieces in one row sit side by side when they fit and stack on phones. Each piece also has a Nudge: two sliders that move it up to 80px any way, on wide screens only. With Move things on (desktop and tablet), drag a piece onto another piece in the same spot to place it beside, above or below, or drag it anywhere else to nudge it. Arrow keys nudge it, Alt plus an arrow moves it a row or a place. Gallery skin: blocks-custom.
- [x] Fixed: turning a phone from landscape to portrait left the builder page too wide.
- [x] Merged to main 2026-12-05 (c286042): rows and nudges.
- [x] Page zones, first step (2026-12-05): the "Build your own" header with three zones (above the header, the header, above the board). Pieces: header image, board name, tagline, your own words, board links, your links, search and the light and dark switch. Each moves between zones with "Move to", or by dragging it onto a piece in another zone in Move things. Your example is the test skin `library/specs/header-custom.json`.
- [x] Builder panel rebuilt with Web Awesome (2026-12-05): tabs on one scrolling line, cleaner menus, sliders, switches and folding groups, icon buttons for moving pieces, Phosphor icons, and a compact toolbar above the preview. All bundled into the site, nothing loaded from outside.
- [x] Phone mode (2026-12-06): phones get the free changes only, with a small preview that stays at the top. Layouts, pieces and Move things wait for a tablet or computer.
- [x] More zones (2026-12-06): Build your own now has a left side, a right side and a footer. The sides sit beside the board, below the ad.
- [x] Zones on every header (2026-12-06): each header keeps its look and gets the same five zones for your own pieces.
- [x] Every part of a component as a piece (2026-12-06): headers, menus, forum rows, category headings, topic rows and board stats split into pieces you can move between their spots.
- [x] Drag handles (2026-12-06): on Desktop and Tablet, hover a piece to see a grip. Drag the grip to move the piece. While dragging, a tray lists the empty spots you can drop into. Move things stays for nudging.
- [x] Color find (2026-12-06): opening a theme or group color outlines where that color is used, scrolls to it and flashes for 3 seconds.
- [x] Gradient editor (2026-12-06): 2 to 5 colors, in a line, in circles or sweeping around a point, with an angle and a center. A color or gradient can also sit over the background photo, with a strength.
- [x] Cover backs (2026-12-06): the big picture behind a framed portrait (posts, profiles) and the header box can be the blurred portrait, a picture from each character's profile, one picture for everyone, a color, a gradient or the member's group color. The framed portrait stays as it is.
- [x] Every element has its own settings (2026-12-06): press Style things, then click anything in the preview. The panel opens that element's settings: hide, colors, gradient fill, font, size, weight, slant, letter case, spacing, line height, alignment, padding, border, corners, shadow and how solid. On a computer or tablet you can also nudge it and move it earlier or later inside the box around it. "Pick the box around it" steps out to bigger boxes. A change applies everywhere that element shows, like every post's date.
- [x] Readability for styled elements (2026-12-06): the picked element's panel says how easy its text is to read on what sits behind it, and offers fixes that keep your hue. Fills you set also show in the skin's readability list, with a Show it button.
- [x] Easier placement (2026-12-06, from your header video): Left in a row now always means left. Drag a piece by its grip onto empty room in its box and a guide shows Left, Center and Right. Drop it outside the hero's name panel and the whole panel moves there.
- [x] Drop anywhere on the page (2026-12-07): while a piece drags, every empty spot it fits shows in place on the page, with its name (beside the hero's panel, above or under the header, the left and right sides). Spots off screen go in a small tray. The hero header has two new spots, left and right of the name panel. Header and menu pieces can trade places when the other side takes that kind of piece (your own links fit everywhere). A post or profile piece stays in its own component, since Jcink only fills its codes inside its own template.
- [x] Arched window as pieces (2026-12-07, from your note): the window is a piece now. Drag it into the spot right of the panel and the board name sits left, the arch right. Or drag the name beside the window in the panel.
- [x] Every fixed element is a piece (2026-12-07): header images, post buttons, portraits, profile headers and tags, the writer side, list headings and page links, board stats' title, redirect rows, subforum headings, and the menus' welcome, switcher and search. Still fixed: the post text (Jcink locks it), table columns, and phone drawers.
- [x] Pieces drawer (2026-12-07): "Add pieces" above the preview. Drag a piece onto the page, or tap it and then tap where it goes. Your own link, fact or words ask for their words first.
- [x] Picking an element in Style things also shows the piece it sits in, with its arrows, line-up, Remove and Move to (2026-12-07).
- [x] Click anything in the preview to open its settings. The Style things button is gone (2026-12-07).
- [x] Usability: Undo and Redo (buttons and Ctrl+Z), a name tag on hover, Escape puts a pick down (2026-12-07).
- [x] Usability: the picked element's settings fold into Colors, Words, Box around it, Where it sits and Its piece (2026-12-07).
- [x] Usability: a pick opens its part's tab in the panel. First-visit tips explain click, grip, Add pieces and Undo (2026-12-07).
- [x] No more one-sided stripes on rounded boxes. A test now fails on them (2026-12-07).
- [x] Placement grid pilot built (2026-12-07): the Foundation forum row and the Hero header are snap grids. Drag a piece by its grip to any cells, drag its corner grip to resize, and pieces it covers wait in "Waiting to be placed" in Add pieces.
- [x] Page buttons on top of the preview work again (2026-12-07).
- [x] Trash can on the piece under the pointer. Add pieces says Close pieces while open, and the drawer has a Close button (2026-12-07).
- [x] Search bar "coming back": it was the drawer listing it as a spare. The drawer now calls those Template pieces. The "Search box in the header" switch is gone (2026-12-07).
- [x] Sidebar pass: one settings card per piece, Jcink names, natural order, and the usability fixes you approved (2026-12-07).
- [ ] Priority before release: words over a picture on purpose, with a readability check. Also two pieces stacked in one cell.
- [x] Words toolbar, Layout and Style tabs in the settings card, page and edit buttons on the preview (2026-12-07).
- [x] Find a setting: search box at the top of the sidebar (2026-12-07).
- [x] Grid for every part (2026-12-07): drag any piece by its grip and its spot turns into a grid, pieces staying where they were. The panel has Place pieces freely and Back to rows.
- [x] Picture shape and size (2026-12-07): pick any picture, then Style, Picture: shape (square, tall, wide, banner, circle and more), width and what stays in view.
- [x] Member and guest view, Foundation guest links as pieces, last post in pieces, square pictures fixed (2026-12-07)
- [x] Sweep: Started by, forum counts, account facts, menu welcome, Foundation stats numbers and account dropdowns split into pieces (2026-12-07)
- [x] Split into pieces button, drops into empty room beside other spots (2026-12-08)
- [x] Style options from skins buyers love, all off until picked (2026-12-08): text effects (gradient letters, outline, text shadow), shaped edges and textures, menu icons with the message badge on the icon.
- [x] **Free placement editor (F0 to F10)** (approved 2026-12-08, plan `docs/editor-plan-free-placement.md`, decisions R1 to R9 in CLAUDE.md section 13). Built on `dev` and merged into `main` 2026-12-08 after your approval.
  - [x] F0. Decisions R1 to R9 recorded, baseline green: 711 unit tests, S1 to S12 (2026-12-08)
  - [x] F1. Click selects. The move, resize and delete controls stay open until you pick something else. Any edge resizes. (S13 to S15, 2026-12-08)
  - [x] F2. Spec version 3: one layout map, Waiting pieces become hidden. Nothing on screen changes. (2026-12-08)
  - [x] F3. Drop anywhere: the first drop makes a grid, empty boxes take drops, pieces overlap with layers, Line up. Checkpoint 1. (S16 to S20, 2026-12-08)
  - [x] F4. Pieces go wherever their Jcink macros work, as many copies as you like, with a reason when they can't. Checkpoint 2. (S21 to S24, 2026-12-08)
  - [x] F5. Every element is a box: elements inside pieces and templates move and keep their look. Layers list. (S25 to S29, 2026-12-08)
    - [x] F5a. The element tree, the script hook list and `docs/editor-tree.md` (2026-12-08)
    - [x] F5b. The renderer moves elements with their look, in the paid skin and the preview (2026-12-08)
    - [x] F5c. The editor moves and hides elements, and the Layers list (2026-12-08)
  - [x] F6. Page regions: header, menu, breadcrumb and your own boxes in top, under, left, right or bottom, with width and alignment. Checkpoint 3. (S30 to S32, 2026-12-08)
  - [x] F7. Full style set: borders per side, each corner, shadows with direction, background layers. (S33, 2026-12-08)
  - [x] F8. Jcink Default base skin. (S34, 2026-12-08)
  - [x] F9. Phone editing: styles, Layers, hide on phones, safe edits. (S35, 2026-12-08)
  - [x] F10. Everything green, docs, test list. (2026-12-08)
  - [x] Checkpoint 4: you approved the merge of `dev` into `main`. (2026-12-08)
  - **Tracey, meanwhile**
    - [ ] Collect skins you admire for their borders, corners, shadows and backgrounds (for F7). Put them in the private reference repo.
    - [ ] List pieces you want in more places (like the login link in the header, top bar and sidebar), for F4.
    - [ ] Test each checkpoint when its list arrives.
- [x] **Editor rebuild** (approved 2026-12-08, plan in `docs/editor-rebuild-plan.md`). Done and merged into `main` 2026-12-08.
  - [x] M0. Golden fingerprints for every spec, version 1 fixtures, decisions D1 to D6 recorded (2026-12-08)
  - [x] M1. Version 2 model and the one-time upgrade of saved skins (2026-12-08)
  - [x] M2. Slot axis data, one edit function, undo history (2026-12-08)
  - [x] M3. Messages between page and preview, drop rules with scene tests (2026-12-08)
  - [x] M4. Engine moves to version 2, old placement code deleted (2026-12-08). Drag is off on `dev` until M5.
  - [x] M5. New preview runtime and double-buffered stage. Drag returns. (2026-12-08)
  - [x] M6. The arrangement card in the settings panel (2026-12-08)
  - [x] M7. Acceptance scenarios S1 to S12 from your test notes, running in CI (2026-12-08). Two fixes it found: Escape mid-drag now reaches the preview, and the trash button no longer covers a narrow piece's grip.
  - [x] M8. Cleanup, address lock, editor docs out of CLAUDE.md (2026-12-08): `docs/editor.md`, `docs/decisions-log.md`, `library/addresses.lock.json`.
  - [x] You approved the merge. Merged into `main` 2026-12-08.
  - [ ] Tracey: test S1 to S12 on the live builder (test list, Editor rebuild group). Failures come back as scenarios first, then fixes.
  - Open editor items when the rebuild started, and where each went:
    - Grids everywhere, drop into empty room, Staff team beside search, search under Quick Links: scenarios S1, S2, S3, S4 and S7 (D2, D3).
    - Last post in pieces and split bundles: scenario S5.
    - Room between two side by side spots: Parked ideas.
    - Picture settings, See it as and the new style options (text effects, edges, textures, menu icons): look settings and views, not frozen. Test them on the live builder as before.
    - Words over a picture and two pieces stacked in one cell: still priority before release, after M8.
    - A buyer's pick of icon per link: Parked ideas (already there).
- [x] Library breadth from the design space table (all 11 done 2026-12-09) (CLAUDE.md section 13). Order picked by Claude at Tracey's request (2026-12-08): mini profile toggle, sectioned application profile, header with words over an image, words-only header, tiny image header, boxed or full-width page shell, board stats sidebar widget, dropdown menus, tabbed categories, tabbed menu panels, extra themes. One commit and push to `dev` per piece.
  - [x] Mini profile that opens on a toggle or collapses (2026-12-08). Posts, layout option "Mini profile": Shown, Open, can close, or Closed, opens on tap. Every post row layout has it. A "Hide profile" or "Show profile" button sits at the top of each mini profile. Without scripts, the mini profile shows. Its CSS prints only in skins that pick it.
  - [x] Sectioned application profile (2026-12-08). Profile layout "Application": Character, About, History and The writer as numbered sections on one page. Options: contents list at the side, on top or none, and section numbers on or off. Sections with empty fields drop out of the list. Test skin: `profile-application`.
  - [x] Header with words over the image (2026-12-09). Header layout "Words over the image": the board name, tagline and search sit on the photo over a dark shade. Options: where the words sit (bottom left, bottom middle, center), the shade (fade from the bottom, the whole photo dimmed, or a band behind the words) and the height. Test skin: `header-overlay`.
  - [x] Words-only header (2026-12-09). Header layout "Words only": no image, the board name in large type with the tagline and search. Options: centered or on the left, a frame (none, double rules, or a box) and the name's size. Test skin: `header-words`.
  - [x] Tiny image header (2026-12-09). Header layout "Tiny image": a small crest or icon beside the board name, search and the switch on the other side. Options: round, square or soft corners, small or medium, beside the name or stacked above it. Test skin: `header-tiny`.
  - [x] Page width, boxed or full (2026-12-09). Whole skin, Shape and spacing, "Page width": Boxed (as before, 1200 px), Wide (1600 px) or Full screen. A look setting, free to change after purchase. Category boxes, topic lists and board stats widen with it. Posts keep their own width so lines stay easy to read. Test skin: `page-full`.
  - [x] Board stats sidebar widget (2026-12-09). Board stats layout "Sidebar widget": a narrow card with the numbers in two columns. With Sidebar picked and a sidebar menu, it moves into the menu on the index. Otherwise it sits at the right or left of the index. Test skin: `stats-widget`.
  - [x] Dropdown menus (2026-12-09). Navigation layout "Dropdown menus": the board name, then a Board menu and a More menu that open on a tap or click. Option "Menus open": on a click, or under the pointer on computers. One menu open at a time. A click outside or Escape closes them. More holds links you add and hides while empty. Test skin: `nav-dropdown`.
  - [x] Tabbed or folding categories (2026-12-09). Every index layout has "Categories": all shown (as before), tabs (one category at a time, picked from a row of tabs named after each category) or folding (a button beside each category title opens and shuts its forums). Each visitor's pick is remembered in their browser. Test skins: `index-tabs`, `index-fold`.
  - [x] Tabbed menu panels (2026-12-09). Navigation layout "Tabbed menu panels": the board name, then Board, Account and More tabs. Each tab opens a row of links under the bar, inside the page, so nothing floats over the ad. Option "Panels at first": Board panel open, or shut until tapped. More leaves while it has no links. Test skin: `nav-tabbed`.
  - [x] Extra themes (2026-12-09). Whole skin, Extra themes: up to 3 more themes beyond light and dark, each with a name you type, built on light or dark. View this theme puts one on screen, then Colors edits it. An extra keeps its base theme's background, photo, gradient and group colors. The switch steps through every theme and shows the next one's name. Contrast advice covers extra themes too. Test skin: `themes-extra`.
- [x] Font size toggle for readers (done 2026-12-09). Whole skin, Fonts and sizes, "Text size button". Readers press Aa to step through Normal, Larger (112.5%) and Largest (125%), kept in their browser. The button sits above the footer credit, and beside the light and dark switch when that is in the menu or header. Sizes only grow, so the 12px floor holds. The ad never changes size. On phones, big display headings stay as they are and body text grows. Code: `library/base/textsize.js`, `textSizeInit` in `src/render/frame.ts`, `TEXT_SIZES` in `src/render/tokens.ts`. Test skin `library/specs/text-size.json`.
- [x] Copyright notice check on every order (done 2026-12-09, hard). `src/checks/copyright.ts`: the notice's words and links reach 4.5:1 on the page panel in every theme, extras included, over a plain or gradient background. Over a photo it is a soft flag, since only a person sees the real photo. No rule may hide, fade, move or shrink it below Jcink's own 7.5pt. A styled element that holds it stays readable. The builder's Colors group shows a failure as must-fix.
  - [x] Copyright notice size (Tracey, 2026-12-09: keep Jcink's size, let buyers make it larger). Fonts and sizes, "Jcink copyright notice": Jcink's size (default), Larger (12px) or Largest (14px). Skins left at Jcink's size print no rule for it.
- [x] Visual diff against the last good render (done 2026-12-09, soft). The gallery writes `shots.json` (every shot with its hash). CI downloads the last passing run's gallery, and `scripts/visual-diff.ts` writes `diff.html` in the review-gallery download: each changed shot, old beside new, plus new and gone shots. It never fails a run. Two local runs in a row shot identical pictures, so it only flags real changes.
- [ ] Text over an uploaded image, a soft flag (CLAUDE.md section 14). Waits for real uploads, which come with saving pictures to the account.

- [ ] Fix or turn off Cloudflare's build for `dev` (found 2026-12-08). It has failed on every `dev` push for weeks, so there is no preview link to test `dev` before a merge. Plan: Tracey opens the failed build log in the Cloudflare dashboard and sends the error. Claude sets the branch build to upload a preview version, so `dev` gets its own test link.
- [x] Tidy CLAUDE.md's code map (found 2026-12-08, done 2026-12-09): the live preview paragraph still describes Move things, `MOVE_JS` and `tokens.positions`, retired by decision D1. Point it at `docs/editor.md`.
- [x] Download package pieces (done 2026-12-09): `src/render/package.ts` and `scripts/build-package.ts`. Full XML, templates-only XML (matches Jcink's own templates-only file byte for byte), install guide, field sheet and image guide, each built from the skin's own parts. Checkout wires them up later.
  - For Tracey to check: the install guide's wording, and on the test board that importing `skin-templates-only.xml` in the templates section's upload box works.
  - Still to do: where to paste a free MuseWith template into the skin to make it the default (CLAUDE.md section 13), avatar sizes per picture spot, and the guide as a PDF (the HTML prints to PDF today).
- [x] Builder fixes from Tracey's testing (2026-12-09)
  - The notes above the builder are bold in a tinted box. A preview that fails shows a red box with a Refresh page button. A builder that fails to start says so the same way.
  - Version stamps: the page asks for `preview.js` and the pack files with a stamp of their contents, so a browser can't mix an old cached page with new builder files. That mix is what stopped the frame loading (the page still showed the retired Move things button).
  - Bring forward and Send back show two stacked squares with an arrow. The solid square is the selected piece, in front or behind. Plain up and down arrows read as nudges.
- [x] True drag and drop (Tracey, 2026-12-09: a box dropped one spot lower vanished). Plan: `docs/editor-plan-true-drag.md`, from how Squarespace's Fluid Engine and Wix Studio work.
  - [x] T1. The piece itself follows the pointer and lands where it shows. The grid's columns show while dragging.
  - [x] T2. Fine 8px rows, so a piece can sit at any height, not only on another piece's row. The first drag in a box measures where everything sits, so nothing jumps.
  - [x] T3. Alignment guides: a thin blue line shows when the landing lines up with another piece's edge or middle, or the box's middle.
  - [x] T4. Never lost: a dropped piece comes to the front, and the builder checks it shows. If not, a note says so and Undo brings it back.
- [x] Canvas editor: real free placement (Tracey, 2026-12-09: the frame shrank in a side box, the board name broke into one letter per line). Plan: `docs/editor-plan-canvas.md`. Gemini reviews it first through `npm run council` (`scripts/council.ts`), then Claude Code builds.
  - [x] Tracey: make a free Gemini API key in Google AI Studio and save it in the cloud environment.
  - [x] Council agrees on the plan (round 4, 2026-12-09, log in `docs/council/canvas.md`). Tracey's go: "come up with a plan ... and start rebuilding" (2026-12-09).
  - [x] K0: scenarios C1 to C11 written and failing (`scripts/e2e/scenarios-canvas.ts`, run with `npx tsx scripts/e2e-editor.ts --canvas`).
  - [x] K1: spec version 5 (`src/spec/canvas.ts`), `migrate`, renderer (`src/render/canvas.ts`), `library/canvases.json` (`scripts/canvas-layout.ts`). Golden output unchanged, preview equals the paid skin for canvases.
  - [x] K2: the editor on a canvas: drag keeps size, resize from every handle, least widths, guides, panels, push down. C1 to C5, C8, C9 and C11 pass (2026-12-09).
  - Known failing on dev before the canvas (from the unfinished true drag work): S1, S4, S9, S13, S19, S23, S32, S34. S1, S4, S9, S13 and S19 test the old header slots, which the canvas replaces. K3 fixes or rewrites each.
  - After K2 (2026-12-09): every old scenario that drags a header piece fails, since header pieces are now `header/main/<id>`: S1 to S4, S7 to S13, S15 to S22, S27, S34, S36, S37. S23 (index) was failing before. K3 rewrites them for the canvas.
  - [x] K3: phones, the paid skin, pictures' shapes, pieces and elements from other boxes on the canvas. The old header scenarios rewritten for the canvas, S23 fixed, C1 to C11 run in CI with the rest (2026-12-09).
  - [x] K4: merged into `main` 2026-12-09 with Tracey's yes. Tracey's first live test (2026-12-09) found: the Welcome piece stuck to the top bar with no name, no ornament on the divider piece, word settings on pictures and ornaments, layer buttons that never dim. All fixed on `dev` (C12 to C15), plus plain shapes in Add pieces.
- [ ] Canvas leftovers (posts and profiles merged into `main` 2026-12-10). Heads parked until Sunday 2026-12-13 (Tracey): the unchecked L2 to L6 items below. Canvases for the rest of the builder (Tracey's go, 2026-12-09). Plan: `docs/editor-plan-canvas-zones.md`, agreed with Gemini in five council rounds (`docs/council/canvas-all.md`).
  - [x] Tracey: approve merging `dev` into `main` to test the first-test fixes live (Test List group "Header canvas fixes"). Her next note (2026-12-09) is fixed on `dev` too: Your picture (menu) on the header showed an empty, stretched box (C16), and a tap on a chip did nothing (C17). Approved 2026-12-09, with the plain switch for the light and dark button added first. Her Jcink Default video (2026-12-09) is fixed too: a Header image piece takes a picture, taking a piece off closes its gap (C18, C19).
  - [x] L1: navigation canvas. Scenarios N1 to N8 written (`scripts/e2e/scenarios-nav.ts`).
    - [x] L1a-1: Foundation's top bar is a canvas: members and guests share cells (`who`), heights per viewer, the phone menu follows the bar, the breadcrumb stays off it. N1 to N5, N7, N8 pass and run in CI (2026-12-09).
    - [x] L1a-2: Jcink Default's and No navigation's account lines are canvases. N9 and N10 (2026-12-10).
    - [x] L1a-3: the bars with menus that open (centered, two rows, ribbons, dropdown, tabbed). The opener is a piece, the links it opens stay list boxes. N6, N11, N12 (2026-12-10).
    - [x] L1b: sidebars and the icon rail, 12 columns. N13, N14 (2026-12-10).
    - [x] Old scenarios that drag `navigation/<slot>/<id>` pieces on Foundation's bar: rewrite for `navigation/main/<id>` (S6, S21, S22, S32. S17 and S18 moved to the Jcink bar, then to the sidebar in L1a-2).
  - [ ] L2: post_row and mini_profile.
    - [x] L2a: Foundation's post is a card: top bar, mini profile and post columns, bottom bar. P1 to P6 (2026-12-10).
    - [x] L2c: zone edits: add or remove a column, drag the edge between columns, hide or show a bar. P7, P8 (2026-12-10).
    - [x] L2d: the mini profile as its own canvas, 12 columns, converted on its own. P9 (2026-12-10).
    - [x] The other post row parts as cards: Side, Top and Editorial. P10 (2026-12-10).
    - [x] Dossier and Icon as cards. Dossier's header and footer are panels in the post's column, carrying the date, name and buttons. Icon's details box is a piece in its column. Jcink Default stays slots. P11, P12 (2026-12-10).
  - [x] L3: profile.
    - [x] Single and Split profiles are cards: the header is the top bar, the body's columns are zones, the profile's long words stay in columns. R1 to R4 (2026-12-10).
    - [x] Cover, Dossier, Foundation, Tabbed and Application profiles (2026-12-10). Cover's name card is a panel in its header that carries the name, group, fields and quote, and its header takes long words. Dossier's side card and file are columns. Foundation is one column. Tabbed and Application: the header is the zone, the tabs and sections stay whole after it with their pieces. Jcink Default stays slots. R5 to R8.
  - [ ] L4: forum_row with cat_head, subf_head and redirect_row.
    - [x] Forum rows are cards in Foundation, Rows, Cards, Contents, Feature and Grid: one body column, each forum on the index page its own card, the forum image frame kept where the part puts it. Split into pieces and phone order work on cards. I1 to I3 (2026-12-10).
    - [ ] cat_head, subf_head and redirect_row as canvases. The category heading sits beside the forum rows in the same template, so it has no box of its own yet. Jcink Default stays slots.
  - [ ] L5: topic_row and topic_list_head.
    - [x] Topic rows are cards in Cards, Compact, Foundation and Timeline: one zone, each topic its own card. Timeline keeps its avatar marker and moderator box beside the card. T1 to T3 (2026-12-10).
    - [ ] topic_list_head as a canvas. Jcink Default stays slots.
  - [ ] L6: memberlist_row and memberlist_head.
    - [x] Member rows are cards in Foundation (a header bar and a body column), Playbill and Portraits. The profile fields stay out of the header. M1 to M3 (2026-12-10).
    - [ ] memberlist_head as a canvas. The Table and Jcink Default rows are table rows and stay slots.
  - [ ] L7: board_stats.
    - [x] Board stats are cards in Gazette, Medallions, Strip and Widget, one zone. The lists of names grow and push down what sits under them. B1, B2 (2026-12-10).
    - [x] Foundation's board stats (Tracey's pick, 2026-12-10: fix 2). The stats box is a panel piece under the stat blocks, so buyers can move, resize, hide or empty it. B3. Jcink Default stays slots.
  - [x] Merged into `main` 2026-12-10 with Tracey's yes (L1 to L7 cards). Test List group "Canvas cards" (cz1 to cz9). Foundation's board stats box merged 2026-12-10.
- [x] Ornament stamps (Tracey, 2026-12-10): each part of each ornament (divider line, motif, mark, every corner) becomes a stamp the buyer places freely on any canvas, so parts mix and match across ornament families. Plan: `docs/editor-plan-stamps.md`, approved 2026-12-10 (spots stay, any skin color, arms stretch).
  - [x] S1 to S4 built on `dev` 2026-12-10: four stamps (line arm, centerpiece, mark, corner) in Add pieces with an Ornaments style menu, their settings in the piece card and on phones, scenarios O1 to O3. Test List group "Ornament stamps" (os1 to os5).
  - [x] Merged into `main` 2026-12-10 with Tracey's yes. Tracey tests os1 to os5 on the live builder.
- [ ] Free template paste spots in the install guide (CLAUDE.md section 13, "Free templates in the install guide"), from the skin's own wrapper and CSS.
- [ ] AI brief reader (Sonnet builds, Haiku tweaks), image palette extraction with local fallback
  - Plain-language tweaks with Haiku ("make it moodier"), changing look settings only.
  - Guardrails (CLAUDE.md section 6): verified email, a daily cap on AI builds, a cap on free full builds, then extra builds at $3 each, credited toward the purchase. Fine-tune controls never call the AI.
  - Anti-repeat rule: track how often each part is used. When two parts fit a brief equally, the less used one wins.
  - Saving briefs to accounts.
- [ ] ACP screenshot field reader
- [ ] Uniqueness check in the flow. Waits for checkout: it compares against sold skins, and the archive of sold skins comes with checkout. Scores each skin before preview and again after any paid layout edit. Under 40% re-picks secondary parts or tokens. Checkout states the promise: at least about 40% different from every other skin we made.

**Tracey, meanwhile**
- [ ] Try the builder on your phone and desktop, note anything confusing
- [ ] Set final prices: tiers, layout-change fee, add-ons
- [x] Builder look: Web Awesome (picked 2026-12-05). Samples: https://claude.ai/artifact/Ph4uyVr63SJ3tVvKasUjZn
- [ ] Write the license, refund and AI disclosure wording (Claude can draft structure, the words are yours)
- [ ] Decide whether you want a separate tool for your own commissions beyond the order form (CLAUDE.md section 18)
- [ ] Write the standard rules list for the Complete tier rules page (yours alone, never AI written)

**Before Phase 4 starts**
- [ ] Footer credit on every paid skin (Tracey, 2026-12-08): "Designed by <buyer name>. Created with MuseWith", with MuseWith linking to the Skin Builder (musewith.app/skin-builder/). The buyer types their name (never AI text). Keep it a plain credit, never an ad, since Jcink's terms bar ads on free boards (CLAUDE.md section 10). Keep the buyer's account ID in a comment for license checks.

## Phase 4: The site

- [x] Quiet landing page and waitlist (Kit), "how we use AI" note. Live 2026-11-29: logo, Afacad Flux and Inter, signup box posting to Kit, Tracey's AI note, thanks page at /thanks.
- [x] Accounts (verified email): done in Phase 2.5
- [ ] Checkout with Stripe Managed Payments, downloads unlock on payment.
  - Reads the member's discount from `/api/me`.
  - Lists any readability advice and asks the buyer to confirm once (note 6b).
  - Ages: 13 or older to join, and under 18 needs a parent for purchases (matches Jcink's Terms of Sale).
  - Privacy policy gains purchases, the sold skin archive and, once the AI reader runs, briefs sent to Anthropic. Check Anthropic's current API data-use wording first.
- [ ] Terms of service page: the license, the refund terms and the AI disclosure. The AI note also shows on sign-up, the home page and the Skin Builder (CLAUDE.md section 5). Your words (Tracey, meanwhile list).
- [ ] License credit in every paid skin: the small footer credit, with the buyer's account ID in a comment (CLAUDE.md section 9).
- [ ] Download package: full XML, templates-only XML, install guide PDF, field sheet, image size guide
  - Install guide: where in the skin's wrapper and stylesheet a buyer pastes a free template (post, face claim and the rest) to make it its default (Tracey, 2026-12-04).
  - Install guide (Tracey, 2026-11-29): short, clear directions, separate from the XML, for every image spot on the board: where to paste it, in what form (HTML, BBCode, plain address, [dohtml] or not), and the exact upload size for the buyer's chosen frame. Built from the image spots each part declares.
- [ ] Skin library: re-downloads, edits (free look changes, paid layout changes), update notices
- [ ] QA queue for soft flags
- [ ] Archive of sold skins: spec in D1, exact delivered files in R2 per order (CLAUDE.md, section 12)
- [x] Templates section, first version (2026-12-03): musewith.app/templates/ lists the free templates. Each has a live preview (desktop and phone), a copy button, a download and its directions. Built on `dev`, goes live when `dev` merges into `main`.
- [x] Tracey: pick which templates go live. All 19 (2026-12-04).
- [x] Cloudflare Web Analytics (2026-12-04): Cloudflare set it up automatically and adds its own script to every page, so no token or snippet is needed. Visits show in the Cloudflare dashboard.
- [x] Separate Kit form for the templates pages: dropped (Tracey, 2026-12-04). One waitlist form until accounts open at launch.
- [ ] Commissions page and order form: custom post template requests at $10 with a 48 hour turnaround (Tracey, 2026-12-04), then skin commissions.
- [ ] Install add-ons (CLAUDE.md section 8): install chat support (about 30 minutes), basic install, full setup. Access through a temporary admin account the buyer deletes afterward. A weekly cap on install slots. Prices set by Tracey.
- [ ] Email: send as hello@musewith.app before launch, and a way to email members about the beta and launch (joining is the waitlist). Plan: a member email export on the Members page first, sent from the business Gmail. A sending service only if you approve its cost.
- [ ] Core + Posting tier: posting templates
- [ ] Genre template sets, sold on MuseWith after Stripe checkout works (Tracey, 2026-12-08). This reverses selling them on Ko-fi. Three genres: modern, supernatural and fantasy. Six matching templates each: post, wanted ad, face claim list, member directory, guidebook and rules. Paid, so the code stays out of the repo and out of the public `site/` files.
  - [x] Modern set, first draft (city transit look, 2026-12-07). The master copy is the private review page, which holds the full code of all six: https://claude.ai/artifact/D8Tnxj2zbBSWYk6HR2EziH
  - [ ] Tracey: review the modern set and name it
  - [ ] Purchases unlock the set on the buyer's MuseWith account. The Worker serves the paid code from private storage (R2 or D1) only to accounts that own it. Refunds turn access off from the Members page. The privacy policy gains a line about purchase records.
  - [ ] Lite Editor for paid sets: opens for owners only, everyone else sees the buy button
  - [ ] READMEs and a download for each set, so buyers also keep a copy
  - [ ] Supernatural set, then fantasy set

**Tracey, meanwhile**
- [x] Move the free templates' text and images into the site (built from `templates/`, 2026-12-04)
- [ ] Set up the support channel (likely Discord)

## Phase 5: Beta

- [ ] 5 to 10 real boards, each imported into the test board
- [ ] Fix the library, not the outputs
- [ ] Up to 3 beta skins released free on RPG-Directory and Tumblr (check RPG-Directory's rules first)
- [ ] Promotion begins. Keep the waitlist warm with regular updates and early beta invites.
- [ ] Test whether Haiku can take over more of the AI work (CLAUDE.md section 6).
- [ ] Early signal: about 50 signups means the AI note isn't scaring people off. The launch goal is about 250, enough to fill the 25 founding spots.
- [ ] Post "we've moved" on the old template board, then set it private

## Phase 6: Launch

- [ ] Launch with Core and Core + Posting
- [ ] Founding-buyer offer live. Details still to set (CLAUDE.md section 18): the earlier idea was $59 Core for the first 25 buyers, whose boards become the public gallery. Revisit against the price ramp.

## Phase 7: After launch

- [ ] Complete tier: webpages (guidebook, rules, claims, member directory), specialty templates, stat/rank system. About 4 weeks after launch. The standard rules list is yours to write (CLAUDE.md section 5).
- [ ] MyBB renderer (free for past buyers). First check whether themes built on MyBB's default templates fall under the LGPL. Build MyBB templates from our own spec.
- [ ] The library grows on a schedule, and owners get new parts through updates.
- [ ] A one-time lawyer review of the license and refund terms once there is revenue.
- [ ] Project Two: the PBP forum platform

---

## Standing jobs

Things that repeat. Claude raises each one when it comes due.

- [ ] Log in to the test board at least monthly, so Jcink's 60-day inactivity rule never applies (Tracey).
- [ ] Re-read Jcink's terms before every library release and at least every 3 months. Last read 2026-11-28, so next by 2027-02-28 (Claude, then a note to Tracey).
- [ ] Read Jcink's Community Forum Guide by hand before posting or promoting on Jcink's own forum (Tracey).
- [ ] Recapture the sample pages whenever the test board's sample content changes (Tracey runs the capture, Claude rebuilds the preview).
- [ ] Set aside about 5% of each sale for library fixes once sales start.

## Foundation bugs found during the port

**Most serious first:** the profile and every member list card run a hidden Jcink search in an iframe to scrape "Recent Posts," checking every half second until it loads. A member list page with 30 members starts 30 searches. The member list header also downloads the Who's Online page on every view to draw status dots. This breaks our no-scraping rule and risks Jcink's ban on highly active scripts (Free ToS IV). The port drops both and links to Jcink's own "all posts by this member" search instead.

Fixed in the library. The originals in `reference/` stay untouched. Worth fixing on Tracey's live boards too.

- Topic list header divider: missing semicolon after `background: var(--color-border-dark)`, so the divider and its margin never applied.
- Userbar greeting and userbar link labels: `font-family: var(--font-size-small) var(--font-display)` puts a size inside `font-family`, so browsers ignore the whole line and the display font never shows there. Should be `font:`.
- The wrapper never loads Raleway, the body font, so body text falls back to the browser's default sans-serif.
- The smallest text size is 0.7rem (about 11px), under the 12px floor. The port raises it.
- Light theme muted text (#777 on #F1F2F4) is about 4.1:1 contrast, under 4.5:1. The port darkens it.
- Post row is missing Jcink's required anchor `<a name='entry<!-- |pid| -->'></a>`, so links to a single post don't jump to that post.
- Mini profile puts custom fields inside `href` (Tracker and Dev buttons). A field holding HTML or a quote breaks the link.
- Member list rows and the profile put member names in `data-` attributes. A name with a quote mark breaks the filter.
- Forum row puts the last poster's name in an image `alt` attribute. Same risk.
- (Not a bug after all) Board stats' `total_topics` is missing from Jcink's docs but works: Tracey's board shows "9 posts in 5 topics." Now in the macro catalog as a confirmed undocumented macro, and restored in the port.
- Mini profile PM button is hardcoded to `parrishrepository.jcink.net`, so on any other board it sends members to Parrish Repository.
- Topic list header has no `<% ANNOUNCEMENTS %>`, so announcements never display.
- Profile has a stray closing `</div>` after the Recent Posts box, a stray `data` attribute on the name, and an unquoted PM link.
- Profile tags (group, status, post count, PM) have a hardcoded light grey background `#f0f0f0` in both themes. In dark, the light text on it is about 2:1, unreadable.
- "Mark all posts as read" and "Delete cookies" links are hardcoded white. On the dark slate, about 3.9:1.
- Topic title bar: the "|" between Track, Email and Print inherits the page's dark text on the accent background, about 3:1 in light and 1.75:1 in dark.
- Signature text was 10px in a hardcoded blue (#339): under the 12px floor and unreadable in dark.
- Forum row puts Jcink's `name` macro (already a link) inside another link. Nested links break in some browsers. Fixed with `name_text`.
- "Mark this forum as read" and "Mark all posts as read" text is 0.45rem (about 7px) in a hardcoded font. Fixed in the JS layer's styles.
- "Users browsing" strip text is hardcoded dark red (#900), unreadable in dark. Fixed.
- Stock page bars and rows: section bars painted with the border color (unreadable in dark), black "pformstrip" text, hardcoded light greys (#EFEFEF, #D6D6D6), red-on-yellow search highlights. All replaced in `library/base/stock.css`.
- Fake bold on the script heading font: Ephesis has only one weight, but headings asked for bold, so browsers drew a fake bold. On Android it shows hollow spots where strokes overlap (the "d" in "Board stats"). Found by Tracey 2026-11-29 on the Stats Strip skin. Fixed library-wide: the heading font always draws at its own weight.
- Index: forum description images sat in a 100px box that scrolled. Fixed: they move into a fixed frame and never scroll.
- Category heading ("Template Repository") is 4.5rem in a hardcoded "Ephesis" font. On phones it runs off the edge. Fixed: the skin's heading font, sized to fit the screen.
- Board stats "Staff List" links to member #1's profile. Jcink's staff page is `index.php?act=Stats&CODE=leaders`.
- Userbar Register button (guests only): Foundation's general link color rule (`a:link`) is more specific than `.fub-btn-register`, so the button text is brown on green (about 1.3:1 in light). Fix: target `a.fub-btn-register:link` and `:visited` too.

## Parked ideas

- Style gaps from skins buyers love (2026-12-08, details in the private repo's `inspiration/NOTES.md`). Our own versions only, never copies. Done 2026-12-08: gradient and outlined text, shaped box edges, pattern textures, icon menu buttons with message badges. Still open: a buyer's pick of icon per link, alert badges beyond messages, how bold and italic look inside descriptions and posts, more picture shapes (stamp, flower, arch, gradient rings), info pieces (weather line, announcement list, picture row, icon link grid), gradient borders and offset shadows, a doodle sticker ornament family, a window box style with folder-tab menus, a floating page tools stack, scrollbar colors and gradient group names.

Ideas that came up mid-task. Reviewed between phases.

- Room between two side by side spots (2026-12-08): a drop into the gap between two spots that sit side by side. Parked by the editor rebuild (D6). Revisit after M7 as a scenario first.

- Our own emoji list for buttons (2026-12-05): CLAUDE.md allows emoji from the buyer or our own list. The panel takes the buyer's emoji only for now. If you want suggestions, write the list yourself (the AI must not pick them).
- Review gallery artifact is full (2026-12-05): the gallery now makes 582 pictures and an artifact holds 511 files. The Dec 5 publish leaves out the four ornament family skins (unchanged, still in each GitHub check download). Next time, teach `scripts/gallery.ts` to write a trimmed artifact page on its own, or split it into two artifacts.
- [x] Custom field labels: done 2026-12-05 with settings per piece ("Which facts show, and their words"). Still open: fill a fact's words from the buyer's field names on the brief page in one tap.
- Collapsible categories on the index. Needs Jcink's exact cat_head markup for its collapse script (`catcollapse.js`). Capture Jcink's default cat_head from a fresh board, or Tracey's own working example.
- Index detail pass (Tracey: the index parts feel dry and basic). Once ornament families exist: ornament dividers on category heads, icons on stats, a full-width image top on cards, hover details. Small details make a skin feel unique.
- Banner height choice for forum images (Tracey, 2026-12-01): let buyers pick short, medium or tall banners (for example 4:1, 3:1, 2:1) on top of the shape options. Free look setting.
- Open private messages look plain on desktop (Tracey, 2026-12-03). Low priority, most boards use Discord. A styled message view could come with the index detail pass.
- Phone layouts the buyer sets (2026-12-07): phones stack every grid in reading order for now. After the first few sales, let buyers set their own phone order.
- Scroll button variants for more varied skins (Tracey, 2026-11-29): square buttons, a switch-style control, and buttons that sit in the sidebar instead of floating.
- Foundation index on phones (found 2026-12-09): the big category title ("Template Repository") sits in a narrow column and breaks mid-word at 375px, at every text size. Fix the Foundation index phone layout so the title gets the full width.
