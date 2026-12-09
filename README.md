# Bright Future School

Website **#16 of the 100 Websites Challenge** — a complete, professional
website for a school in Lahore, Pakistan.

Built by **Abdullah Mahmood**.

## What it is

A six-page school website for **Bright Future School**:

- **Home** (`index.html`) — hero with admissions open 2027, why the
  school, notice board with dated notices, classes preview,
  testimonials
- **Classes** (`classes.html`) — Playgroup & Nursery, KG, Class 1–2,
  Class 3–5, Class 6–8 and Class 9–10 (Matric), with subjects and
  monthly fees — filter by level (All / Montessori / Primary /
  Middle / Matric) — plus campus facilities (science lab, library,
  computer lab, sports ground, transport, safe campus)
- **Fees** (`fees.html`) — full fee structure: monthly fees from
  Rs. 4,500 (Playgroup & Nursery) to Rs. 10,000 (Matric), one-time
  charges (form Rs. 1,000, admission Rs. 10,000, refundable
  security Rs. 5,000, annual Rs. 6,000), sibling discount 10%,
  transport Rs. 3,500/month, and payment methods
- **Admissions** (`admissions.html`) — three clear steps: fill in
  the form, see the first payment estimate live, then submit. A
  confirmed application gets a reference like `BFS-XXXXXX` and a
  one-tap WhatsApp confirmation to the school; documents needed
  are listed below the form
- **About** (`about.html`) — Principal Usman Tariq, Vice Principal
  Saima Raza, Head of Academics Faisal Javed; teachers Hira Nawaz
  (English), Daniyal Sheikh (Mathematics), Maryam Iqbal (Science);
  testimonials (4.9★ from 500+ parents) and FAQs
- **Contact** (`contact.html`) — 45-B Main Boulevard, Johar Town,
  Lahore. Mon–Fri 8:00 AM – 3:00 PM, Sat 9:00 AM – 12:00 PM,
  Sun closed; school office Mon–Fri 8:00 AM – 4:00 PM. Admissions
  0300 765 4321, admissions@brightfutureschool.pk, Google Maps
  directions, and a message form

## How to run locally

No build step and no backend. Any static server works:

```bash
# Option 1 — Python (from this folder)
python3 -m http.server 8000
# then open http://localhost:8000

# Option 2 — just open index.html in a browser
```

Google Fonts (Manrope + Sora) load from fonts.googleapis.com; the site
falls back to system fonts offline.

## Project structure

```text
.
├── index.html            # Home + notice board
├── classes.html          # Classes & programmes, with level filter
├── fees.html             # Fee structure (monthly + one-time tabs)
├── admissions.html       # Application, live fee estimate, reference + WhatsApp
├── about.html            # Leadership, teachers, testimonials, FAQs
├── contact.html          # Hours, location, admissions, message form
├── assets/
│   ├── css/
│   │   └── style.css     # All styles (responsive, light + dark)
│   ├── js/
│   │   └── script.js     # Menu, filter, fee tabs, admissions
│   │                     # form + live estimate + reference + WhatsApp,
│   │                     # FAQ, hours highlight, open/closed badge
│   └── img/
│       ├── img-01.jpg    # Students raising hands in class
│       ├── img-02.jpg    # Teacher addressing the class
│       ├── img-03.jpg    # Hero — teacher presenting a lesson
│       ├── img-04.jpg    # Students walking to the school building
│       ├── img-05.jpg    # Science lab experiment
│       └── img-06.jpg    # Students reading in the library
├── README.md
└── .gitignore
```

## Notes

- Admissions are front-end only: the form validates the required fields
  and shows an on-page confirmation. There is no server or database.
- School name, staff names, fees, hours and contact details are
  placeholders for the challenge episode — please update them here if
  the school changes them.
- The hero "Open Now" badge is time-aware: it reads the visitor's
  clock against the opening hours above.

## Challenge

This is website #16 in Abdullah Mahmood's **100 Websites Challenge**
— one professional business website at a time, following the
"Top 100 Business Website Ideas for Pakistan" list.
