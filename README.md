# Dentist Website Template (JSON-Powered & WhatsApp Booking Ready)

A responsive, multi-page dental clinic website template designed for fast client customization and resale.

## Quick Customization (Edit Only 1 File)

Open **`data/clinic-data.json`** and update the clinic's details:

- **`clinic`**: Clinic name, monogram letter, tagline, description, DCI badge, copyright year.
- **`doctor`**: Lead doctor's full name, short name, credentials, experience, photo path.
- **`location`**: Street address, locality, city, pincode, **Google Maps direct link** (`googleMapsUrl`), and **Google Maps iframe embed URL** (`googleMapsEmbedUrl`).
- **`contact`**: Display phone, `tel:` number, **WhatsApp number** (country code + number, digits only, e.g. `919643605267`), emails.
- **`hours`**: Operating days and timings.
- **`socials`**: Instagram, Facebook, YouTube, Google Maps links.
- **`treatments`**: List of dental treatments/services (automatically populates all booking form dropdowns across all 8 pages).
- **`booking`**: Modal title, time slots, and WhatsApp message greeting/closing.

All 8 pages (`index.html`, `services.html`, `invisalign.html`, `dental-implants.html`, `results.html`, `reviews.html`, `about.html`, `contact.html`) automatically load and render data from `data/clinic-data.json`.

## How Booking Works

Every inline booking form and booking modal across all 8 pages validates patient details, builds a formatted WhatsApp message containing the selected treatment, preferred date, preferred time slot, patient contact details, and notes, opens WhatsApp chat directly (`https://wa.me/...`), and shows an on-page booking summary with a fallback "Open WhatsApp Chat" button and "Copy Details" button.

## Running Locally & Deploying

Because browsers block `fetch()` of local JSON files over `file://`, preview locally using **VS Code Live Server** or:

```bash
python3 -m http.server 8000
```

Then deploy directly to **Netlify**, **Hostinger**, **Vercel**, or any static web host.
