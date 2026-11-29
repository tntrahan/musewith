# Stripe's agent setup prompt (saved 2026-11-29)

Stripe generated this during account setup. Tracey pasted it into a Claude Code session.
It is Stripe's text, kept as a reference for Phase 4 (checkout). Do not act on it without asking Tracey.
Keys are left out on purpose. Keys go in Cloudflare's settings when checkout is built, never in this repo.

Setup chosen in Stripe (2026-11-29): "Accept online payments" plus "Simplify digital sales"
(Managed Payments: Stripe is merchant of record and handles tax, fraud, disputes and payment support).
The prompt below only says "Payments". The plan must cover Managed Payments too.

---

Help me get started building on Stripe. Here's my context:

Business: musewith.app
Description: Musewith sells digital design tools for online roleplay forums. Customers use our web app to build a custom forum theme ("skin") for Jcink-hosted forums, preview it free, then pay once to download the theme files. We also offer free post templates and paid custom theme design. All products are delivered digitally. Nothing ships physically.
Stripe products I need: Payments

Follow these steps in order.

1. Install the Stripe CLI, if not installed, with `npm install -g @stripe/cli`
2. Install the Stripe agent plugin or agent skills with the command: `stripe agent setup`
3. Use the stripe_implementation_planner MCP tool with my business context to generate a tailored, best-practices Stripe integration plan for my use case. If I already have an integration, review it against the plan and suggest improvements.

Then help me build a Stripe integration using my API keys.

Here is the publishable key: (left out, see above)
