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

When hosted on GitHub Pages it is available at `https://<your-username>.github.io/<repository-name>/`.

## Repository structure

```
.
├── index.html                 # Landing page linking to every experiment
├── Program-01-client-server-http/
│   ├── README.md              # Objective, result, viva questions
│   └── screenshots/           # Output screenshots from the practical file
├── Program-02-personal-profile/
│   ├── profile.html
│   ├── README.md
│   └── screenshots/
└── ...                        # Programs 03 - 24
```

## Experiments

| No. | Experiment | Folder |
|-----|------------|--------|
| 01 | Client-Server Architecture & HTTP using Developer Tools | [`Program-01-client-server-http/`](Program-01-client-server-http/) |
| 02 | Basic HTML5 Personal Profile Page | [`Program-02-personal-profile/`](Program-02-personal-profile/) |
| 03 | Department Webpage using Semantic HTML5 | [`Program-03-department-semantic-html/`](Program-03-department-semantic-html/) |
| 04 | Course Information Page (Lists, Tables, Navigation) | [`Program-04-course-info-page/`](Program-04-course-info-page/) |
| 05 | College Event Page with Image, Audio and Video | [`Program-05-event-media/`](Program-05-event-media/) |
| 06 | Student Registration Form (HTML5 Controls) | [`Program-06-registration-form/`](Program-06-registration-form/) |
| 07 | Registration Form with HTML5 Validation | [`Program-07-form-validation/`](Program-07-form-validation/) |
| 08 | Course Page with Meta Tags, Favicon and SEO | [`Program-08-meta-seo-favicon/`](Program-08-meta-seo-favicon/) |
| 09 | Student Portal: Navigation, Forms and Feedback | [`Program-09-student-portal-ui/`](Program-09-student-portal-ui/) |
| 10 | Accessible College Webpage | [`Program-10-accessible-webpage/`](Program-10-accessible-webpage/) |
| 11 | Inline, Internal and External CSS | [`Program-11-css-methods/`](Program-11-css-methods/) |
| 12 | Student Profile (Selectors, Specificity, Inheritance) | [`Program-12-css-selectors-specificity/`](Program-12-css-selectors-specificity/) |
| 13 | Product Card using the CSS Box Model | [`Program-13-box-model-card/`](Program-13-box-model-card/) |
| 14 | Responsive Food Menu using Flexbox | [`Program-14-flexbox-food-menu/`](Program-14-flexbox-food-menu/) |
| 15 | Responsive News Page with Media Queries | [`Program-15-responsive-news/`](Program-15-responsive-news/) |
| 16 | Pseudo-classes and Pseudo-elements | [`Program-16-pseudo-classes-elements/`](Program-16-pseudo-classes-elements/) |
| 17 | CSS Transforms, Transitions and Animations | [`Program-17-transforms-animations/`](Program-17-transforms-animations/) |
| 18 | Bootstrap Grid System and Utilities | [`Program-18-bootstrap-grid/`](Program-18-bootstrap-grid/) |
| 19 | Student Portal using Bootstrap Components | [`Program-19-bootstrap-portal/`](Program-19-bootstrap-portal/) |
| 20 | Fix and Validate HTML/CSS Errors | [`Program-20-debug-validate/`](Program-20-debug-validate/) |
| 21 | Cross-Browser Testing and Optimization | [`Program-21-testing-optimization/`](Program-21-testing-optimization/) |
| 22 | Deploying a Static Site on GitHub Pages | [`Program-22-github-pages-deploy/`](Program-22-github-pages-deploy/) |
| 23 | Website Maintenance and Accessibility | [`Program-23-maintenance-accessibility/`](Program-23-maintenance-accessibility/) |
| 24 | Mini Project: Campus Connect | [`Program-24-mini-project-campus-connect/`](Program-24-mini-project-campus-connect/) |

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
