# Vivek Sharma — Personal Website Guide

This is a static, zero-build personal portfolio built with plain **HTML, CSS, and JavaScript**. Most content changes can be made by editing a single file: **`data.js`**.

---

## 1. Project Files

| File | Purpose |
| :--- | :--- |
| **`data.js`** | All dynamic content: leadership pillars, experience roles, earlier roles, key work highlights, skills/technologies, and certifications. **Edit this file for most updates.** |
| **`index.html`** | Page layout and static text (your name, hero intro, quick-facts box, section headings, contact details, and footer). |
| **`styles.css`** | Colors (light & dark mode), fonts, spacing, and print stylesheet. |
| **`app.js`** | Renders the data from `data.js`, handles search/filters, pop-up modals, theme toggle, copy buttons, and the contact form `mailto:` link. |

---

## 2. Preview Your Changes Locally

Because the site uses ES modules (`type="module"`), open it through a local web server rather than double-clicking `index.html`.

From this folder, run:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open **http://127.0.0.1:8765/** in your browser. After saving a file, refresh the page (press `Cmd + Shift + R` on Mac if your browser caches old files).

---

## 3. Adding & Updating Content in `data.js`

Open **`data.js`** in any code editor (e.g. VS Code). Keep the commas, curly braces `{ }`, and quotes `" "` matching the surrounding items.

### A. Add a New Role (Experience)

Find `export const ROLES = [` and add a new object at the **top** of the list (so your newest role appears first):

```js
  {
    id: "new-company-lead",           // Unique short ID (no spaces)
    title: "Lead Data Engineer",
    org: "Company Name",
    period: "01/2027 – Present",
    location: "Melbourne",
    isCurrent: true,                  // Shows a green "Current" badge (set old role to false)
    domains: ["leadership", "cloud"], // Filter tags: "leadership", "cloud", "modeling", "governance"
    summary:
      "One-sentence overview written in first person (I lead... / I built...).",
    highlights: [
      "I led the migration of...",
      "I established standards for...",
      "I mentored a team of...",
    ],
    techs: ["GCP BigQuery", "dbt (Data Build Tool)", "Python", "Technical Leadership"],
  },
```

> **Tip:** If an item in `techs` matches the exact `name` of an entry in `SKILLS` (case-sensitive), visitors can click that tag to open its pop-up details modal automatically. If it doesn't match an existing skill, it simply displays as a plain tag.
>
> Don't forget to change `isCurrent: true` to `isCurrent: false` on your previous role!

### B. Move an Older Role to "Earlier Career Foundation"

When a role becomes older and you want a shorter summary instead of a full card:

1. Remove its object from `ROLES`.
2. Add a short entry to `EARLIER_ROLES`:

```js
  {
    org: "Company Name",
    role: "Job Title · MM/YYYY – MM/YYYY · City",
    summary: "One short sentence summarizing your key contribution and leadership.",
  },
```

### C. Add a New Technology / Skill

Find `export const SKILLS = [` and add a new object anywhere inside the list (grouping near similar items keeps it tidy):

```js
  {
    name: "Apache Airflow",          // Display name (match this in ROLES[].techs to make tags clickable)
    cat: "eng",                      // Must match one of the category IDs below
    catLabel: "Orchestration",       // Short label shown above the card title
    short: "One-line summary shown on the skill card.",
    detail:
      "A longer first-person explanation shown when a visitor clicks the card.",
    focus: ["DAG Orchestration", "CI/CD Testing", "SLA Monitoring"],
    usedIn: ["Company Name (2027–Present)"],
  },
```

Valid `cat` values (defined in `SKILL_CATEGORIES`):

| `cat` value | Filter Button Label |
| :--- | :--- |
| `"cloud"` | Cloud Platforms |
| `"eng"` | Data Engineering |
| `"modeling"` | Modelling & Governance |
| `"code"` | Languages & Tuning |
| `"bi-ops"` | BI, Cloud Ops & CI/CD |
| `"leadership"` | Leadership |

To **add a brand-new filter category**, add `{ id: "ai", label: "AI & ML" }` to `SKILL_CATEGORIES` and then use `cat: "ai"` on matching skills.

To **remove a technology**, delete its `{ ... },` block from `SKILLS` (and remove its name from any role's `techs` array if desired).

### D. Add a New Certification

Find `export const CERTIFICATIONS = [` and add an object:

```js
  {
    issuer: "Google Cloud",
    title: "Professional Data Engineer",
    desc: "Designing, building, and operationalizing secure, scalable data processing systems on GCP.",
    badge: "Verified Credential",
  },
```

### E. Add or Update "Key Work / High-Impact Platforms"

Find `export const SELECTED_IMPACT = [` and add or edit an item:

```js
  {
    domain: "Banking · Platform Modernization",
    title: "Real-Time Streaming Platform",
    description:
      "I led the design and rollout of a low-latency streaming ingestion platform...",
    tags: ["GCP Dataflow", "BigQuery", "Data Quality"],
  },
```

> **Layout note:** This section renders as a **2-column grid** on desktop, so an even number of cards (e.g., 4 or 6) looks best and avoids leaving an empty gap.

### F. Edit "How I Lead" Pillars

Find `export const LEADERSHIP_PILLARS = [` and edit the `index`, `title`, and `text` fields of any card.

---

## 4. Updating Text Outside `data.js`

Some one-off details live directly in **`index.html`**:

- **Browser tab title & SEO description:** `<title>` and `<meta name="description">` at the top of `index.html`.
- **Hero headline, intro, and location pill:** Inside `<section id="about" class="hero">`.
- **Quick-facts card (18+, 4 Clouds, Current Role, Focus):** Inside `<aside class="hero-facts">`.
- **Section titles & intros:** Each `<section>` (`#leadership`, `#experience`, `#impact`, `#skills`, `#certifications`, `#contact`).
- **Contact details (email, phone, location, referrals):** Inside `<section id="contact">`.

> **Important when changing your email address:** Update it in all three places:
> 1. Hero facts card in `index.html`
> 2. Contact section (`mailto:` link and `data-copy` attribute) in `index.html`
> 3. Contact form submission handler in `app.js` (search for `mailto:viveksh212@gmail.com`)

---

## 5. Changing Colors or Fonts (`styles.css`)

All main colors and fonts are controlled in the `:root` block at the top of **`styles.css`**:

- `--accent` / `--accent-hover` / `--accent-soft`: Primary blue accent color (automatically adapts for light and dark modes via `light-dark(lightColor, darkColor)`).
- `--bg-page` / `--bg-surface` / `--bg-subtle`: Background shades.
- `--font-display`, `--font-sans`, `--font-mono`: Font families.

The site also has a `@media print` section at the bottom of `styles.css` so clicking **Print** produces a clean resume printout.

---

## 6. Quick Troubleshooting

- **A section suddenly looks blank after an edit:** Usually a missing comma `,`, unclosed quote `"`, or extra bracket `}` in `data.js`. Open your browser's Developer Tools (`Cmd + Option + I` → **Console**) to see the exact line number of the error, or run:
  ```bash
  node --check data.js
  ```
- **Role/skill counter looks wrong on first paint:** JavaScript updates the counters (`#role-count`, `#skill-count`) automatically on load. You can optionally update the fallback numbers in `index.html` to match.
- **Quotes inside text:** If you need a double quote inside a double-quoted string, either escape it (`\"`) or use single quotes (`'`).

---

## 7. Publishing Your Site

Because there is no build step, you can publish this folder directly to any static host:

- **GitHub Pages:** Push `index.html`, `styles.css`, `data.js`, `app.js`, and `README.md` to a repository and enable Pages in Settings.
- **Netlify / Cloudflare Pages / Vercel:** Drag and drop the folder (or connect your Git repo) with no build command and output directory set to `.`.
