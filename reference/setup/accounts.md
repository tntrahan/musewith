# Turning on accounts

The code is done. These steps happen in your own Discord, Google and Cloudflare accounts, so only you can do them. About 30 minutes. Each works from a phone browser, but Google's console is easier on a computer.

Secrets go only into Cloudflare. Never paste them in chat or into the repo. IDs are not secret: send those to Claude.

## 1. The database (Cloudflare)

1. Cloudflare dashboard → Storage & databases → D1 SQL database → Create.
2. Name: `musewith`. Location: automatic. Create.
3. Copy the **Database ID** and send it to Claude. Done 2026-12-04.

The tables make themselves on the first visit. Nothing else to set up.

## 2. Discord login

1. Go to discord.com/developers/applications → New Application → name it `MuseWith`.
2. Optional: add the MuseWith logo as the app icon. People see it on the login screen.
3. Open **OAuth2**.
4. Copy the **Client ID** and send it to Claude.
5. Press **Reset Secret** and copy the **Client Secret**. Keep it for step 4 below.
6. Under **Redirects**, add exactly: `https://musewith.app/auth/callback/discord`. Save.

## 3. Google login

1. Go to console.cloud.google.com → create a project named `MuseWith`.
2. Open **Google Auth Platform** → Get started.
   - App name: `MuseWith`. Support email: hello@musewith.app or your business Gmail.
   - Audience: **External**.
   - Contact email: yours.
3. **Branding**: add the logo, home page `https://musewith.app`, and a privacy policy link (see "Privacy policy" below).
4. **Clients** → Create client → **Web application**.
   - Authorized redirect URI, exactly: `https://musewith.app/auth/callback/google`
   - Copy the **Client ID** and send it to Claude.
   - Copy the **Client Secret**. Keep it for step 4 below.
5. **Audience** → **Publish app**. Until you publish, only test users you list can log in. MuseWith asks only for name and email, so Google does not need to review it.

## 4. Secrets (Cloudflare)

Cloudflare dashboard → Workers & Pages → `musewith` → Settings. In the right-hand menu, pick the **first** item, **Variables and secrets**. Not the list inside **Builds**: only the build step reads that one, and the live site never sees it (found 2026-12-04, when login failed with `discord-no-secret`). Add. Pick type **Secret** for all three:

| Name | Value |
| --- | --- |
| `DISCORD_CLIENT_SECRET` | the Discord secret from step 2 |
| `GOOGLE_CLIENT_SECRET` | the Google secret from step 3 |
| `ADMIN_EMAILS` | the email you log in with. Only this account sees the numbers page at musewith.app/stats/. Separate several with commas. |

Secrets stay put when the site redeploys.

## 5. Go live

The Database ID is in `wrangler.jsonc`. Claude adds both Client IDs. Then you approve the merge of `dev` into `main`.

Then test:
1. musewith.app → Continue with Discord. Log in. You land on your account page.
2. Open a template → Save for later → Copy code.
3. Your account page shows the template under both lists.
4. musewith.app/stats/ shows the copy.
5. Log out and try Google.

## Privacy policy

Google asks for a privacy policy link before you publish. It's written: `https://musewith.app/privacy/` (`site/privacy/index.html`). What the site keeps, which the policy must match:

- Email and display name from Discord or Google. Never a password.
- Which templates a member saved, and which they copied while logged in.
- Copy presses from visitors who are not logged in, with no name, address or IP attached.
- A login cookie that lasts 30 days.
- Members can delete their account on their account page. That removes their email, name, logins and saved templates. Their copy presses stay in the totals with no name attached.
