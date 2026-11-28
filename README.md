# Quality Care website

The public website for Quality Care (quality-care.co.ke), rebuilt in Next.js 16, React 19, Tailwind CSS 4 and Motion.
It replaces the WordPress site while keeping its content, photos and URLs (`/`, `/about-us/`, `/services/`, `/contact-us/`, `/about-us/#team`).

## Run

```bash
npm install
npm run dev      # http://localhost:3260
npm run build && npm start
```

Copy `.env.example` to `.env.local` and set:

| Variable | Purpose |
| --- | --- |
| `QC_FRAPPE_URL` | The Quality Care system (Frappe, `quality_care` app). It supplies the Training Calendar, live fees and CPD points, and receives enquiries and enrolments. Without it those parts show a friendly fallback with phone and email. |
| `QC_DATA_SOURCE` | `static` (default): courses, fees and class dates come from `src/content/timetable.ts`, and enrolments reach the team as detailed enquiries. `live`: they come from the Quality Care system, and enrolments become pending requests in the portal. |
| `NEXT_PUBLIC_SITE_URL` | Public address, used for canonical links, Open Graph and the sitemap. |

## Where things live

| What | File |
| --- | --- |
| Contact details, team, values, stats, clients, map location, WhatsApp | `src/content/site.ts` |
| Services and courses (one entry per page under `/services/<slug>/`) | `src/content/services.ts` |
| FAQ answers | `src/content/faq.ts` |
| Gallery photos | `src/content/gallery.ts` |
| Brand colours, fonts, spacing | `src/app/globals.css` (`@theme`) |

### Common changes

- **Years of experience:** worked out as the current year (in Nairobi) minus `foundedYear` (2017) in `site.ts`, so it goes up by itself every 1 January. The homepage refreshes hourly and About daily, so no rebuild is needed.

- **Add a client:** put the logo in `public/images/clients/` and add one line to `clients` in `site.ts`. Up to five clients show as large still tiles, each once; from six the logos scroll in a band (two rows from fourteen).
- **Show the office on the map:** set `mapQuery` and `mapLabel` in `site.ts` to the office address or building name.
- **WhatsApp:** the chat widget uses `whatsapp` in `site.ts` (currently `254715226997`). Set it to `null` to hide the widget.
- **Courses and class dates (static mode, the default):** edit `src/content/timetable.ts`. Classes drop off the calendar once they start.
- **Courses and class dates (live mode):** these come from the Quality Care system, not from this code. Tick *Show on Website* on a course (Item) and plan its classes; set *Places* and *Open for Website Enrolment* on each class.
- **Add a course:** add an entry to `services` in `services.ts`. Its page, menu entry and sitemap entry are created automatically.

## Enquiries

The form posts to `/api/enquiry/`, which validates it, drops spam (honeypot and per-IP rate limit) and forwards it to Frappe's
public `frappe.www.contact.send_message`. Frappe saves it as a received **Communication** and, if
*Contact Us Settings → Forward To Email* is set, emails it to the team. *Contact Us Settings* must not be disabled.

## Training Calendar and enrolment

In **static** mode (the default) the calendar reads `src/content/timetable.ts`, and an enrolment is sent as a
detailed enquiry (course, dates, contact, every participant, total) through the same Frappe contact endpoint as the
contact form, with a `WEB-…` reference. The rest of this section describes **live** mode (`QC_DATA_SOURCE=live`).

`/calendar/` lists planned classes of website courses (refreshed every 5 minutes); `/enrol/<class>/` takes a request
from one person or an institution with several participants, through `/api/enrol/` to the app's public `enrol` endpoint.
A request is saved as a pending **Class Enrolment**. Staff confirm or decline it in the portal (Training → Enrolments):
confirming adds the trainees to the class and drafts an invoice for those places; staff submit it and email it from the
invoice page, and the email carries the M-Pesa pay link. Nothing is charged online before a place is confirmed.

**Deploying:** run the site behind nginx (or another proxy) that sets `X-Forwarded-For`. The app limits enrolments to 10
per hour per visitor address, and without the header every visitor would share the website server's address.

## Content rules

All text comes from the original site; only spelling and grammar were corrected. Do not add statistics, testimonials,
accreditations, prices or dates that Quality Care has not published.
