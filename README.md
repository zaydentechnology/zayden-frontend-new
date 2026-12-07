# Zayden Tech Solutions — Website

A static, responsive website for Zayden Tech Solutions LLP. Uses plain HTML, CSS and JavaScript, with no build step.

## Files

```
zayden-website/
├── index.html        Home: hero + live chat demo, AI Workforce (6 products), 9 practices, stats, process, global presence
├── services.html     AI Workforce products + all 9 practices with their named sub-services
├── about.html        Company story, what clients get, values
├── contact.html      Contact details (phone, email, WhatsApp, hours)
├── css/style.css     All styles (brand colours set in :root)
├── js/main.js        Mobile menu, animations, contact form, CONTACT DETAILS CONFIG
├── assets/
│   ├── logo.png        Logo (trimmed, transparent background)
│   ├── logo-light.png  Logo variant for the dark footer
│   └── favicon.svg     Browser tab icon
└── robots.txt
```

## Before going live: update your details

Open `js/main.js` and edit the `SITE_CONFIG` block at the top:

| Setting        | What to put                                              |
|----------------|----------------------------------------------------------|
| `email`        | Business email                                           |
| `phone`        | First phone number (India)                               |
| `phone2`       | Second phone number (UAE)                                |
| `whatsapp`     | WhatsApp number, digits only with country code (`9198…`) |
| `regions`      | Countries served, shown in footer and contact page       |
| `hours`        | Business hours                                           |
| `social`       | LinkedIn / Instagram / Facebook profile URLs             |
| `emailjs`      | Keys for the quote chatbot's automatic email, see below  |

These values are filled into every page automatically. Also update the placeholder text in the
footer and `contact.html`, which shows only if JavaScript is disabled.

### Quote chatbot (home page) → automatic email

The home page has a floating chat assistant (it opens once per visit after the visitor scrolls past the hero;
"Enquire" buttons on the services page also open it). When a visitor finishes the chat and taps
**Send enquiry**, it emails the enquiry automatically using [EmailJS](https://www.emailjs.com)
(free plan: 200 emails/month). One-time setup, about 10 minutes:

1. Create a free account at emailjs.com.
2. **Email Services → Add New Service → Gmail**, and connect **akkuakramb@gmail.com**.
   Enquiries are sent *from* this account. Copy the **Service ID**.
3. **Email Templates → Create New Template**, and set:
   - **To Email:** `{{to_email}}`
   - **From Name:** `Zayden Website`
   - **Reply To:** `{{reply_to}}` (so you can reply straight to the visitor)
   - **Subject:** `New enquiry from {{name}}: {{main_services}}`
   - **Content:**
     ```
     Name: {{name}}
     Email: {{email}}
     Phone: {{phone}}
     Company: {{company}}
     Services: {{services}}

     Project:
     {{message}}

     Sent from {{page}} on {{submitted_at}}
     ```
   Save it and copy the **Template ID**.
4. **Account → General**: copy your **Public Key**.
5. Paste the three values into `SITE_CONFIG.emailjs` at the top of `js/main.js`.
   `toEmail` is the enquiries inbox (currently `zaydentechnology@gmail.com`): it gets a CC of every confirmation sent to the client, and client replies go there.
6. **Security:** in EmailJS **Account → Security**, add your website's domain to the allowed list
   so other sites can't use your keys. Enable reCAPTCHA there if you start getting spam.

Until the keys are filled in, the chatbot can't send automatically. It offers the visitor
**Send by email** (opens their email app with everything pre-filled) and **WhatsApp us** instead.

The chatbot's services and sub-services are in `QUOTE_CATALOG` near the chatbot code in `js/main.js`.

## Preview locally

Double-click `index.html`, or run a local server from this folder:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Deploy (free options)

- **Netlify:** drag and drop this folder at app.netlify.com/drop
- **GitHub Pages:** push to a repo → Settings → Pages → deploy from `main`
- **Any cPanel / shared hosting:** upload the folder contents to `public_html`

## Brand colours

Black theme with accents taken from the "AI Workforce" poster.

| Token    | Hex       | Use                                  |
|----------|-----------|--------------------------------------|
| `--accent` | `#EF3B45` | Primary buttons, highlights (logo red) |
| `--cyan` | `#35D0FF` | Secondary accents, AI-powered items  |
| `--bg`   | `#050505` | Page background                      |

## Services

Nine practices, shown by their plain names: Software & Technology, Data & Analytics, AI Solutions
(Custom AI & Machine Learning on the services page), IT Support & Maintenance, Digital Marketing,
Social Media Management, Digital Advertising, Branding & Creative, Consulting.

AI Workforce products (from the poster): Zayden Agents, VoicePulse, ChatSpark, WaveBot, LeadLens, LinkFlow.

The home page's service pop-up panels are copies of the services page content (`<template>` blocks
at the end of `index.html`). If you edit a service on `services.html`, update the matching template too.
