# Introduction to Web Technologies - Practical File

**Course:** Introduction to Web Technologies (26CSE0106)
**Name:** Sehjal Saxena
**Roll No.:** 2610990090
**Group:** G9 | **Semester:** Ist (Batch 2026)
**Institution:** Chitkara University, Punjab (B.E. Computer Science & Engineering)
**Submitted to:** Dr. Abhishek Khanna, Assistant Professor

This repository contains all 24 experiments from my IWT practical file: HTML5, CSS3, Bootstrap, testing, optimization, GitHub Pages deployment and a mini project. Every experiment has its own folder with the source code, notes, viva questions and output screenshots.

## Landing page

Open [`index.html`](index.html) in the root. It links to every HTML experiment.

It is also available at `https://sehjalsaxena0090.github.io/IWT-Practicals/`.

## Repository structure

```
.
├── index.html                       # Landing page linking to every experiment
└── programs/
    ├── Program-01-client-server-http/
    │   ├── README.md                # Objective, result, viva questions
    │   └── screenshots/             # Output screenshots from the practical file
    ├── Program-02-personal-profile/
    │   ├── profile.html
    │   ├── README.md
    │   └── screenshots/
    └── ...                          # Programs 03 - 24
```

## Experiments

| No. | Experiment | Folder |
|-----|------------|--------|
| 01 | Client-Server Architecture & HTTP using Developer Tools | [`programs/Program-01-client-server-http/`](programs/Program-01-client-server-http/) |
| 02 | Basic HTML5 Personal Profile Page | [`programs/Program-02-personal-profile/`](programs/Program-02-personal-profile/) |
| 03 | Department Webpage using Semantic HTML5 | [`programs/Program-03-department-semantic-html/`](programs/Program-03-department-semantic-html/) |
| 04 | Course Information Page (Lists, Tables, Navigation) | [`programs/Program-04-course-info-page/`](programs/Program-04-course-info-page/) |
| 05 | College Event Page with Image, Audio and Video | [`programs/Program-05-event-media/`](programs/Program-05-event-media/) |
| 06 | Student Registration Form (HTML5 Controls) | [`programs/Program-06-registration-form/`](programs/Program-06-registration-form/) |
| 07 | Registration Form with HTML5 Validation | [`programs/Program-07-form-validation/`](programs/Program-07-form-validation/) |
| 08 | Course Page with Meta Tags, Favicon and SEO | [`programs/Program-08-meta-seo-favicon/`](programs/Program-08-meta-seo-favicon/) |
| 09 | Student Portal: Navigation, Forms and Feedback | [`programs/Program-09-student-portal-ui/`](programs/Program-09-student-portal-ui/) |
| 10 | Accessible College Webpage | [`programs/Program-10-accessible-webpage/`](programs/Program-10-accessible-webpage/) |
| 11 | Inline, Internal and External CSS | [`programs/Program-11-css-methods/`](programs/Program-11-css-methods/) |
| 12 | Student Profile (Selectors, Specificity, Inheritance) | [`programs/Program-12-css-selectors-specificity/`](programs/Program-12-css-selectors-specificity/) |
| 13 | Product Card using the CSS Box Model | [`programs/Program-13-box-model-card/`](programs/Program-13-box-model-card/) |
| 14 | Responsive Food Menu using Flexbox | [`programs/Program-14-flexbox-food-menu/`](programs/Program-14-flexbox-food-menu/) |
| 15 | Responsive News Page with Media Queries | [`programs/Program-15-responsive-news/`](programs/Program-15-responsive-news/) |
| 16 | Pseudo-classes and Pseudo-elements | [`programs/Program-16-pseudo-classes-elements/`](programs/Program-16-pseudo-classes-elements/) |
| 17 | CSS Transforms, Transitions and Animations | [`programs/Program-17-transforms-animations/`](programs/Program-17-transforms-animations/) |
| 18 | Bootstrap Grid System and Utilities | [`programs/Program-18-bootstrap-grid/`](programs/Program-18-bootstrap-grid/) |
| 19 | Student Portal using Bootstrap Components | [`programs/Program-19-bootstrap-portal/`](programs/Program-19-bootstrap-portal/) |
| 20 | Fix and Validate HTML/CSS Errors | [`programs/Program-20-debug-validate/`](programs/Program-20-debug-validate/) |
| 21 | Cross-Browser Testing and Optimization | [`programs/Program-21-testing-optimization/`](programs/Program-21-testing-optimization/) |
| 22 | Deploying a Static Site on GitHub Pages | [`programs/Program-22-github-pages-deploy/`](programs/Program-22-github-pages-deploy/) |
| 23 | Website Maintenance and Accessibility | [`programs/Program-23-maintenance-accessibility/`](programs/Program-23-maintenance-accessibility/) |
| 24 | Mini Project: Campus Connect | [`programs/Program-24-mini-project-campus-connect/`](programs/Program-24-mini-project-campus-connect/) |

## How to run

No build step is needed.

1. Clone or download the repository.
2. Open `index.html` in a browser and click an experiment, or open any program's HTML file directly.
3. Optional: serve it locally with `python -m http.server 8000` and visit `http://localhost:8000`.

Programs 18, 19 and 24 load Bootstrap 5.3.3 from a CDN, so they need an Internet connection.

## Deploy on GitHub Pages

1. Push this repository to GitHub (the `main` branch).
2. Open **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Open the published URL once the deployment finishes.

## Notes on included files

- Source code for Programs 2-20 and 24 is taken from the practical file.
- Programs 5, 8, 10, 17 and 20 reference images, audio, video or an icon that are not part of the PDF, so small **placeholder** files are included. Replace them with your own.
- The PDF shows the TechNova College Fest site used in Programs 21-23 only as screenshots, so those folders contain a **reconstructed** version built to match the screenshots (see each program's README).
- Program 1 is done in the browser's Developer Tools, so it has screenshots and notes only.

## License

Released under the [MIT License](LICENSE).
