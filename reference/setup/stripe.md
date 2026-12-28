# Stripe setup for the template maker

The code is on `dev` (2026-12-28). Nothing charges anyone until these steps are done and `dev` is merged into `main`.

How it works: Get the code saves the template to the buyer's account. An unpaid template shows "This template's code is $5" and a Buy button. Buy opens Stripe Checkout with Managed Payments on, so Stripe is the merchant of record and handles sales tax and VAT. After payment, Stripe sends the buyer back to the maker, which checks the payment with Stripe and shows the code. The webhook records the payment too, in case the buyer closes the tab. Only the server prints the code. A paid template stays unlocked through later edits. The "made with MuseWith" credit is on by default. Taking it off in the Look tab makes the template $6, or $1 more for a template already bought with the credit. An active discount from /admin/ lowers the price, 100% makes it free, and the owner's templates are free.

Sandbox (done 2026-12-28): product "Template" `prod_VtHD5QVGbUKOjp`, tax code Digital Finished Artwork (`txcd_10505001`). A Checkout Session with Managed Payments on and the Worker's exact fields was accepted, $5, Stripe as tax party.

## 1. In the Stripe dashboard

Done by Claude on 2026-12-28 (live): product "Template" `prod_VtYkJv1eVaFmWy`, tax code `txcd_10505001`, $5. Coupon "Beta tester: one free template" (100% off that product, once) with 10 single-use promotion codes. The codes are in Stripe, Product catalog, Coupons. They are never written in this public repo. Checkout shows a promo code box. A 100% code makes a $0 checkout, which the Worker accepts ("no_payment_required").

Still yours:

1. Settings, Business: change the product description. It still says you sell through Ko-fi.
2. Developers, API keys: the secret key, or a restricted key with write access to Checkout Sessions, for step 2.
3. The webhook: added by Claude 2026-12-28 (`we_1UrmBBIdnNpYIgQcpRdPI2Cf`, musewith.app/api/stripe/webhook). Reveal its signing secret in Developers, Webhooks and put it in step 2.

Always-free member: once she signs up, open /admin/, find her, and give her a 100% discount with no end date. Her templates then never charge.

## 2. In Cloudflare (Workers and Pages, musewith, Settings, Variables and Secrets)

Add three, as secrets:

- `STRIPE_SECRET_KEY`: the key from step 1, item 2
- `STRIPE_WEBHOOK_SECRET`: the `whsec_` secret from step 1, item 3
- `STRIPE_TEMPLATE_PRODUCT`: `prod_VtYkJv1eVaFmWy`

Until all three are set, Buy answers "Checkout is not open yet".

## 3. Before it goes live

- Update the privacy policy (`site/privacy/`): payments through Stripe, and which templates a member paid for (`made_purchases`). See `privacy-policy-outline.md`.
- Test once with a Stripe sandbox if you can add one. Otherwise buy one template yourself with a discount below 100% on your own test account, then refund it in Stripe.
