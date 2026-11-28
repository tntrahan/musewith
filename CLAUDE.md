# Musewith

Musewith is a hub for play-by-post roleplay: free templates, a paid Jcink Skin Builder, custom commissions, and later a forum platform.

Read `docs/DECISIONS.md` before any work. It is the source of truth and overrides `docs/handoff-2026-11-27.md` where they disagree.

Key rules:
- Fixed costs stay near $0. Do not add paid services without asking.
- The AI in the product never writes code, text or images. It only picks parts and settings from the human-made library.
- Stack: TypeScript on Cloudflare (Pages, Workers, D1, R2). See DECISIONS.md section 10.
- Writing style for anything Tracey reads: direct, short sentences, active voice, no em dashes, no semicolons, no filler.
- Ask in rounds of 3 questions or fewer, with a recommendation.
- Record new decisions in `docs/DECISIONS.md`, and say when one reverses an earlier one.
