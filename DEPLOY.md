# Deploying the Quality Care website

The site runs as a small Node.js server behind nginx. Node 20 or newer is needed on the server.

## 1. Build

On your machine (or a build server):

```bash
npm ci
npm run bundle      # builds, then copies public/ and static files into .next/standalone/
```

`.next/standalone/` is now the whole website: copy that folder to the server as `/srv/quality-care-website/`.

## 2. Settings

On the server, create `/srv/quality-care-website/.env` from `.env.example`:

```
QC_FRAPPE_URL=https://<the live Quality Care site>
QC_DATA_SOURCE=static
NEXT_PUBLIC_SITE_URL=https://quality-care.co.ke
```

`NEXT_PUBLIC_SITE_URL` is read at build time too, so set it in your shell before `npm run bundle` if it differs from the default.

## 3. The Quality Care system must accept messages

Enquiries and enrolments reach the team through the Quality Care site's contact inbox. In Desk, open
**Contact Us Settings**: untick **Disabled** and set **Forward To Email** (for example training@quality-care.co.ke).
Deploying the `quality_care` app does this automatically on sites where it was never set up.
If it is off, the website tells visitors it can't send and logs the reason; nothing is lost silently.

## 4. Run it

```bash
sudo cp deploy/quality-care-website.service /etc/systemd/system/
sudo systemctl daemon-reload && sudo systemctl enable --now quality-care-website
```

Then put nginx in front with `deploy/nginx.conf.example` and get a certificate with certbot.
The config passes each visitor's address on (`X-Forwarded-For`); keep that line.

The website sends its own security headers (content security policy, HSTS, no framing, and so on;
see `next.config.ts`). Don't add a second set in nginx: two content security policies combine, and
the stricter mix can block the Google map. If you embed something new (a video, an analytics
script), add its address to the policy in `next.config.ts` first.

## 5. Check

```bash
BASE=https://quality-care.co.ke npm run check
```

Every page should load with no broken images, console errors or sideways scrolling on desktop and phone.

## Switching to live data later

Once the `quality_care` app with the website endpoints is deployed (`bench --site <site> migrate`, then
`bench --site <site> clear-cache`) and the portal is updated, set `QC_DATA_SOURCE=live` in `.env` and restart:
`sudo systemctl restart quality-care-website`.

## Updating

Build again, copy the new `.next/standalone/` over the old folder (keep `.env`), and restart the service.
