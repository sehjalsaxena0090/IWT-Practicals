# Program 23: Website Maintenance and Accessibility

**Course:** Introduction to Web Technologies (26CSE0106)  
**Name:** Sehjal Saxena | **Roll No.:** 2610990090 | **Group:** G9

**Title of program:** Maintain a deployed website by updating content, correcting broken links, validating HTML and CSS, and verifying accessibility and responsive behavior across screen sizes.

## Objective

To maintain a deployed website by updating content, correcting broken links, validating HTML and CSS, and verifying accessibility and responsive behaviour.

## Requirements

- The deployed website and its GitHub repository.
- W3C HTML and CSS validators and browser Developer Tools.
- Git or the GitHub web interface to commit the corrections.

## Files

- [`college-event-site/index.html`](college-event-site/index.html)

Open the HTML file in any modern browser (or run a local server such as `python -m http.server`).

> **Note:** college-event-site/ is the **reconstructed** maintained version of the deployed site (event date text changed from 20 to 25 November, as recorded in the PDF). The poster artwork still reads 20 November, exactly as noted in the maintenance record.

## Observation & Result

The deployed website was reviewed and updated for content, links, validation, accessibility and responsiveness.

## Output Screenshots

**Figure 23.1:** Content update: GitHub commit diff for index.html changing the event date text from 20 November to 25 November (+1 −1,

![Figure 23.1](screenshots/figure-23-1.png)

**Figure 23.2:** Live verification: the deployed site at sehjalsaxena.github.io/college-event-site/ now reads 25 November in the intro text,

![Figure 23.2](screenshots/figure-23-2.png)

**Figure 23.3:** Broken-image test: with an intentionally broken image reference committed, the hero poster fails to load on the live site and

![Figure 23.3](screenshots/figure-23-3.png)

**Figure 23.4:** Recovery: after the corrected image path was committed, the hero poster loads again on the live site

![Figure 23.4](screenshots/figure-23-4.png)

**Figure 23.5:** HTML validation of the live URL with the W3C Nu Html Checker: no errors, one warning that the section with id="about"

![Figure 23.5](screenshots/figure-23-5.png)

**Figure 23.6:** CSS validation of the live URL with the W3C CSS Validator: "Congratulations! No Error Found" (CSS level 3 + SVG)

![Figure 23.6](screenshots/figure-23-6.png)

**Figure 23.7:** Keyboard accessibility: pressing Tab moves focus to the About link on the live site, which shows a visible focus outline

![Figure 23.7](screenshots/figure-23-7.png)

**Figure 23.8:** Lighthouse report for the live URL: Performance 96, Accessibility 100, Best Practices 96, SEO 100

![Figure 23.8](screenshots/figure-23-8.png)

**Figure 23.9:** Accessibility check in the Elements tab: the hero image has alt="TechNova College Fest poster" with width and height set

![Figure 23.9](screenshots/figure-23-9.png)

**Figure 23.10:** Responsive check at 375 px width: header and navigation stack, and the content fits without horizontal scrolling

![Figure 23.10](screenshots/figure-23-10.png)

**Figure 23.11:** Responsive check at 1280 px width: wide layout with the event cards in three columns

![Figure 23.11](screenshots/figure-23-11.png)

## Viva-Voce Questions

**Q1. Why is website maintenance necessary after deployment?**  
Ans: Content becomes outdated, links and assets break and standards change, so regular maintenance keeps the site correct and usable.

**Q2. Which tools are used to validate HTML and CSS?**  
Ans: The W3C Markup Validation Service and the W3C CSS Validation Service.

**Q3. Why should corrections be committed to the repository?**  
Ans: Commits record each change, allow review and rollback, and trigger GitHub Pages to publish the updated site.
