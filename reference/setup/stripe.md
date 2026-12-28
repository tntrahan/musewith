# Stripe setup for the template maker

The code is on `dev` (2026-12-28). Nothing charges anyone until these steps are done and `dev` is merged into `main`.

How it works: Get the code saves the template to the buyer's account. An unpaid template shows "This template's code is $5" and a Buy button. Buy opens Stripe Checkout with Managed Payments on, so Stripe is the merchant of record and handles sales tax and VAT. After payment, Stripe sends the buyer back to the maker, which checks the payment with Stripe and shows the code. The webhook records the payment too, in case the buyer closes the tab. Only the server prints the code. A paid template stays unlocked through later edits. The "made with MuseWith" credit is on by default. Taking it off in the Look tab makes the template $6, or $1 more for a template already bought with the credit. An active discount from /admin/ lowers the price, 100% makes it free, and the owner's templates are free.

Sandbox (done 2026-12-28): product "Template" `prod_VtHD5QVGbUKOjp`, tax code Digital Finished Artwork (`txcd_10505001`). A Checkout Session with Managed Payments on and the Worker's exact fields was accepted, $5, Stripe as tax party.

## 1. In the Stripe dashboard

1. Settings, Business: change the product description. It still says you sell through Ko-fi. Describe MuseWith's digital design tools instead, like the Skin Builder page does.
2. Settings, Managed Payments: check that it is on.
3. Product catalog, Create product:
   - Name: Template (or what you like buyers to see).
   - Product category (tax code): pick one labeled "Eligible for Managed Payments" that fits a downloaded digital design. Stripe only lets eligible codes use Managed Payments.
   - Price: $5 one time. The code sets the amount itself, so this price is only for the dashboard.
   - Copy the product id (starts with `prod_`).
4. Developers, Webhooks, Add endpoint:
   - URL: `https://musewith.app/api/stripe/webhook`
   - Events: `checkout.session.completed` and `checkout.session.async_payment_succeeded`
   - Copy the signing secret (starts with `whsec_`).
5. Developers, API keys: use the secret key, or a restricted key with write access to Checkout Sessions.

## 2. In Cloudflare (Workers and Pages, musewith, Settings, Variables and Secrets)

Add three, as secrets:

- `STRIPE_SECRET_KEY`: the key from step 5
- `STRIPE_WEBHOOK_SECRET`: the `whsec_` secret from step 4
- `STRIPE_TEMPLATE_PRODUCT`: the `prod_` id from step 3

Until all three are set, Buy answers "Checkout is not open yet".

## 3. Before it goes live

- Update the privacy policy (`site/privacy/`): payments through Stripe, and which templates a member paid for (`made_purchases`). See `privacy-policy-outline.md`.
- Test once with a Stripe sandbox if you can add one. Otherwise buy one template yourself with a discount below 100% on your own test account, then refund it in Stripe.
