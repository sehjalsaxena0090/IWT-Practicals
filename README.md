# Introduction to Web Technologies (26CSE0106)

> **Name:** **Sehjal Saxena**  
> **Roll No.:** **2610990090**  
> **Group:** **G9** · **Semester:** **1**  
> **Course:** **Introduction to Web Technologies (26CSE0106)**  
> **Institution:** **Chitkara University, Punjab (B.E. Computer Science & Engineering)**  
> **Submitted to:** **Dr. Abhishek Khanna, Assistant Professor**

A complete first-semester web technologies practical repository containing **24 experiments** across **4 modules**—covering HTML5, CSS3, Bootstrap, debugging, optimization, GitHub Pages deployment, and a mini project—complete with an **interactive web portal** ([`index.html`](index.html)), source files, viva questions, and **61 output screenshots**.

**Live Portal:** [https://sehjalsaxena0090.github.io/IWT-Practicals/](https://sehjalsaxena0090.github.io/IWT-Practicals/)

---

## Repository Structure

```text
IWT-Practicals/
├── index.html                                           # Interactive web portal with live previews, source viewer & screenshots
├── README.md                                            # Repository documentation
├── LICENSE                                              # MIT License
├── .nojekyll                                            # Bypass Jekyll processing on GitHub Pages
└── programs/                                            # All 24 practical experiments
    ├── Program-01-client-server-http/                   # DevTools HTTP inspection (notes & screenshots)
    ├── Program-02-personal-profile/                     # Basic HTML5 personal profile page
    ├── Program-03-department-semantic-html/             # Semantic HTML5 department webpage
    ├── Program-04-course-info-page/                     # Lists, nested lists, tables & navigation
    ├── Program-05-event-media/                          # Embedded image, audio & video
    ├── Program-06-registration-form/                    # HTML5 form controls
    ├── Program-07-form-validation/                      # Built-in HTML5 constraint validation
    ├── Program-08-meta-seo-favicon/                     # Meta tags, favicon & basic SEO
    ├── Program-09-student-portal-ui/                    # Student portal UI/UX & feedback messages
    ├── Program-10-accessible-webpage/                   # Accessibility, skip link, alt text & focus styles
    ├── Program-11-css-methods/                          # Inline, internal & external CSS
    ├── Program-12-css-selectors-specificity/            # Selectors, specificity & inheritance
    ├── Program-13-box-model-card/                       # Product card using the CSS box model
    ├── Program-14-flexbox-food-menu/                    # Responsive food menu with Flexbox
    ├── Program-15-responsive-news/                      # Responsive news layout with media queries
    ├── Program-16-pseudo-classes-elements/              # CSS pseudo-classes & pseudo-elements
    ├── Program-17-transforms-animations/                # CSS transforms, transitions & keyframe animations
    ├── Program-18-bootstrap-grid/                       # Bootstrap 5 grid system & utilities
    ├── Program-19-bootstrap-portal/                     # Student portal with Bootstrap components
    ├── Program-20-debug-validate/                       # HTML/CSS debugging & W3C validation
    ├── Program-21-testing-optimization/                 # Cross-browser testing & performance optimization (before/after)
    ├── Program-22-github-pages-deploy/                  # Static site deployment on GitHub Pages
    ├── Program-23-maintenance-accessibility/            # Website maintenance & accessibility improvements
    └── Program-24-mini-project-campus-connect/          # Mini project: Campus Connect portal
```

Each folder inside [`programs/`](programs/) includes its own `README.md` (aim, objective, requirements, observation, viva questions) and a `screenshots/` directory with browser outputs.

---

## Requirements

- **Modern Web Browser:** Google Chrome, Mozilla Firefox, or Microsoft Edge (with Developer Tools)
- **Code Editor:** Visual Studio Code (or any text editor)
- **Internet Connection:** Required for **Programs 18, 19, and 24** (Bootstrap 5.3.3 loaded via CDN)
- **Local HTTP Server (Optional):** Python 3 or VS Code Live Server for serving pages over `http://localhost`

---

## Live Portal & Running Locally

No build step is needed.

### Option 1: GitHub Pages

Open the hosted practical file portal directly at [https://sehjalsaxena0090.github.io/IWT-Practicals/](https://sehjalsaxena0090.github.io/IWT-Practicals/).

### Option 2: Open locally

1. Clone the repository:
   ```bash
   git clone https://github.com/sehjalsaxena0090/IWT-Practicals.git
   cd IWT-Practicals
   ```
2. Open [`index.html`](index.html) in a browser to browse all experiments, live previews, source code, screenshots, and viva Q&As—or open any individual HTML file inside [`programs/`](programs/).

### Option 3: Serve over a local server

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

---

## Module Overview (`24` Experiments)

| Module | Experiments | Key Concepts Covered | Jump to Section |
|---|---:|---|---|
| **HTML5 Fundamentals** | 10 | HTTP/DevTools, document structure, semantic tags, lists, tables, media, forms, validation, SEO, accessibility | [View](#html5-fundamentals-10) |
| **CSS3 Styling & Responsive Design** | 7 | Inline/internal/external CSS, selectors, specificity, box model, Flexbox, media queries, pseudo-selectors, animations | [View](#css3-styling--responsive-design-7) |
| **Bootstrap** | 2 | Bootstrap 5.3.3 responsive grid, utility classes, navbar, cards, badges & forms | [View](#bootstrap-2) |
| **Testing, Deployment & Mini Project** | 5 | W3C validation, cross-browser testing, asset optimization, GitHub Pages deployment, accessibility maintenance, mini project | [View](#testing-deployment--mini-project-5) |

---

### HTML5 Fundamentals (10)

| No. | Experiment | Key Concepts | Source | Notes |
|---:|---|---|---|---|
| 01 | Client-Server Architecture & HTTP | DevTools Network tab, GET/POST, status codes `200`/`304`/`404` | — | [Guide & Screenshots](programs/Program-01-client-server-http/README.md) |
| 02 | Basic HTML5 Personal Profile Page | `<!DOCTYPE html>`, headings, paragraphs, `<strong>`, `<em>`, `<mark>`, links | [`profile.html`](programs/Program-02-personal-profile/profile.html) | [Notes](programs/Program-02-personal-profile/README.md) |
| 03 | Department Webpage using Semantic HTML5 | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>` | [`department.html`](programs/Program-03-department-semantic-html/department.html) | [Notes](programs/Program-03-department-semantic-html/README.md) |
| 04 | Course Information Page | Ordered, unordered & nested lists, `<table>`, in-page & external links | [`course.html`](programs/Program-04-course-info-page/course.html) | [Notes](programs/Program-04-course-info-page/README.md) |
| 05 | College Event Page with Media | `<img>` (`alt`), `<audio controls>`, `<video controls poster>` | [`event.html`](programs/Program-05-event-media/event.html) | [Notes](programs/Program-05-event-media/README.md) |
| 06 | Student Registration Form | Text, password, radio, checkbox, `<select>`, `<textarea>`, submit/reset | [`registration.html`](programs/Program-06-registration-form/registration.html) | [Notes](programs/Program-06-registration-form/README.md) |
| 07 | Registration Form with Validation | `required`, `pattern`, `min`/`max`, `minlength`/`maxlength`, `type="email"` | [`validated_registration.html`](programs/Program-07-form-validation/validated_registration.html) | [Notes](programs/Program-07-form-validation/README.md) |
| 08 | Course Page with Meta Tags & SEO | `<meta>` description/keywords/author, viewport, `<link rel="icon">`, headings | [`course_seo.html`](programs/Program-08-meta-seo-favicon/course_seo.html) | [Notes](programs/Program-08-meta-seo-favicon/README.md) |
| 09 | Student Portal UI/UX & Feedback | Consistent layout, cards, form handling, `aria-live="polite"` status feedback | [`portal.html`](programs/Program-09-student-portal-ui/portal.html) | [Notes](programs/Program-09-student-portal-ui/README.md) |
| 10 | Accessible College Webpage | Skip-to-content link, keyboard `:focus` outlines, `alt` text, `autocomplete` | [`accessible.html`](programs/Program-10-accessible-webpage/accessible.html) | [Notes](programs/Program-10-accessible-webpage/README.md) |

### CSS3 Styling & Responsive Design (7)

| No. | Experiment | Key Concepts | Source | Notes |
|---:|---|---|---|---|
| 11 | Inline, Internal and External CSS | Stylesheet linking, priority order, colours, `rem` units, typography | [`index.html`](programs/Program-11-css-methods/index.html) · [`styles.css`](programs/Program-11-css-methods/styles.css) | [Notes](programs/Program-11-css-methods/README.md) |
| 12 | Selectors, Specificity & Inheritance | Element, class, ID, attribute & combined selectors, cascade order | [`profile.html`](programs/Program-12-css-selectors-specificity/profile.html) | [Notes](programs/Program-12-css-selectors-specificity/README.md) |
| 13 | Product Card using CSS Box Model | Margin, padding, border, `width`/`height`, `box-sizing: border-box` | [`card.html`](programs/Program-13-box-model-card/card.html) | [Notes](programs/Program-13-box-model-card/README.md) |
| 14 | Responsive Food Menu with Flexbox | `display: flex`, `flex-wrap`, `gap`, `flex` sizing across viewports | [`menu.html`](programs/Program-14-flexbox-food-menu/menu.html) | [Notes](programs/Program-14-flexbox-food-menu/README.md) |
| 15 | Responsive News Page | Mobile-first layout, CSS Grid/Flexbox, `@media` breakpoint queries | [`news.html`](programs/Program-15-responsive-news/news.html) | [Notes](programs/Program-15-responsive-news/README.md) |
| 16 | Pseudo-classes & Pseudo-elements | `:hover`, `:focus`, `:nth-child`, `::before`, `::after`, `::first-letter` | [`pseudo.html`](programs/Program-16-pseudo-classes-elements/pseudo.html) | [Notes](programs/Program-16-pseudo-classes-elements/README.md) |
| 17 | Transforms, Transitions & Animations | `transform` (`scale`/`rotate`/`translate`), `transition`, `@keyframes` | [`motion.html`](programs/Program-17-transforms-animations/motion.html) | [Notes](programs/Program-17-transforms-animations/README.md) |

### Bootstrap (2)

| No. | Experiment | Key Concepts | Source | Notes |
|---:|---|---|---|---|
| 18 | Bootstrap Grid System & Utilities | Responsive 12-column `.row`/`.col-*` breakpoints, spacing & colour utilities | [`grid.html`](programs/Program-18-bootstrap-grid/grid.html) | [Notes](programs/Program-18-bootstrap-grid/README.md) |
| 19 | Student Portal using Bootstrap | Navbar, cards, badges, form controls & responsive container layout | [`portal_bootstrap.html`](programs/Program-19-bootstrap-portal/portal_bootstrap.html) | [Notes](programs/Program-19-bootstrap-portal/README.md) |

### Testing, Deployment & Mini Project (5)

| No. | Experiment | Key Concepts | Source | Notes |
|---:|---|---|---|---|
| 20 | Fix and Validate HTML/CSS Errors | Unclosed tags, invalid attributes, CSS syntax fixes & W3C validation | [`index.html`](programs/Program-20-debug-validate/index.html) · [`courses.html`](programs/Program-20-debug-validate/courses.html) · [`styles.css`](programs/Program-20-debug-validate/styles.css) | [Notes](programs/Program-20-debug-validate/README.md) |
| 21 | Cross-Browser Testing & Optimization | Unoptimized vs optimized comparison (`before/` vs `after/`), WebP & `defer` | [`before/index.html`](programs/Program-21-testing-optimization/before/index.html) · [`after/index.html`](programs/Program-21-testing-optimization/after/index.html) | [Notes](programs/Program-21-testing-optimization/README.md) |
| 22 | Deploying a Static Site on GitHub Pages | TechNova fest site deployment, branch publishing & live URL verification | [`college-event-site/index.html`](programs/Program-22-github-pages-deploy/college-event-site/index.html) | [Notes](programs/Program-22-github-pages-deploy/README.md) |
| 23 | Website Maintenance & Accessibility | Contrast, landmarks, ARIA, keyboard navigation & validation audit | [`college-event-site/index.html`](programs/Program-23-maintenance-accessibility/college-event-site/index.html) | [Notes](programs/Program-23-maintenance-accessibility/README.md) |
| 24 | Mini Project: Campus Connect | Integrated multi-section campus portal combining HTML5, CSS3 & Bootstrap | [`index.html`](programs/Program-24-mini-project-campus-connect/index.html) | [Notes](programs/Program-24-mini-project-campus-connect/README.md) |

---

## Course Outcomes & Lab Environment

<details>
<summary>Course Outcomes (CO1 – CO6)</summary>

| CO | Description | Mapped Programs |
|---|---|---|
| **CO1** | Explain web technologies, Internet and client-server architecture, web protocols, DNS, domain names, and hosting | Program 1 |
| **CO2** | Develop standards-compliant HTML5 pages with semantic elements, multimedia, forms, metadata, and basic SEO | Programs 2–8 |
| **CO3** | Design user-friendly web interfaces by applying UI and UX principles and modern design practices | Programs 9, 10 |
| **CO4** | Construct responsive pages with CSS3 selectors, layouts, Flexbox, media queries, and animations | Programs 11–17 |
| **CO5** | Develop mobile-first websites using Bootstrap grid, components, and utility classes | Programs 18, 19 |
| **CO6** | Evaluate website quality through testing, debugging, optimization, validation, and deployment | Programs 20–24 |

</details>

<details>
<summary>Lab Environment</summary>

| Component | Tool / Platform | Usage |
|---|---|---|
| **Code Editor** | Visual Studio Code (latest stable) | Writing HTML, CSS, and JavaScript (Programs 2–24) |
| **Web Browsers** | Chrome, Firefox, Edge (latest versions) | Output viewing, Developer Tools, device emulation |
| **Markup & Style** | HTML5 and CSS3 (living standard) | Structure, forms, media, layouts, Flexbox, animations |
| **Scripting** | JavaScript ES6+ (basic) | Interactive feedback & UI behaviour (Programs 9, 21–23) |
| **CSS Framework** | Bootstrap 5.3.3 (CDN) | Grid, navbar, cards, and forms (Programs 18, 19, 24) |
| **Validation** | W3C HTML and CSS Validators | Checking corrected markup and stylesheets (Programs 20, 23) |
| **Version Control & Hosting** | Git 2.34+ and GitHub Pages | Static website deployment and maintenance (Programs 22–24) |

</details>

---

## Deploy on GitHub Pages

1. Push this repository to GitHub on the `main` branch.
2. Open **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Visit the published URL once the deployment workflow finishes.

---

## Notes

- Source code for Programs 2–20 and 24 is taken from the practical file.
- Programs 5, 8, 10, 17, and 20 reference images, audio, video, or an icon not bundled in the PDF, so lightweight **placeholder** media files are included; replace them with your own assets as needed.
- The TechNova College Fest site used in Programs 21–23 appeared in the PDF only as screenshots, so those folders contain a **reconstructed** implementation matching the screenshots (details in each program's `README.md`).
- Program 1 is performed directly in Browser Developer Tools, so it contains documentation and screenshots only.

---

## Author & License

| Name | Roll No. | Group | Semester | Course |
|---|---|---|---|---|
| **Sehjal Saxena** | **2610990090** | **G9** | **1** | **Introduction to Web Technologies (26CSE0106)** |

Released under the [MIT License](LICENSE).
