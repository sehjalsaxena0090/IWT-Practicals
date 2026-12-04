# Program 21: Cross-Browser Testing and Optimization

**Course:** Introduction to Web Technologies (26CSE0106)  
**Name:** Sehjal Saxena | **Roll No.:** 2610990090 | **Group:** G9

**Title of program:** Test a responsive college event webpage across browsers and screen sizes, identify compatibility issues, and optimize images, CSS, and media resources to improve loading performance.

## Objective

To test a responsive college event webpage across browsers and screen sizes, identify compatibility issues, and apply basic optimizations to improve loading performance.

## Requirements

- Computer with Google Chrome, Mozilla Firefox and Microsoft Edge (or the browsers available).
- Developer Tools with Device Mode and the Network tab.
- The responsive college event webpage with its images, CSS and media files.

## Files

- [`before/index.html`](before/index.html)
- [`after/index.html`](after/index.html)

Open the HTML file in any modern browser (or run a local server such as `python -m http.server`).

> **Note:** before/ and after/ contain a **reconstructed** copy of the TechNova College Fest page. The PDF only shows this code as screenshots (VS Code and Network tab), so the page was rebuilt to match those screenshots. Images are generated placeholders (the original JPEGs were 1.3-2.2 MB each).

## Observation & Result

The webpage was tested across browsers and viewports, the identified issues were recorded, and the image and script optimizations were applied to improve loading performance.

## Output Screenshots

**Figure 21.1:** Cross-browser test: before/index.html in Google Chrome at desktop width, with header, navigation and hero image

![Figure 21.1](screenshots/figure-21-1.png)

**Figure 21.2:** Cross-browser test: the same page in Microsoft Edge shows an identical layout, with no browser-specific differences

![Figure 21.2](screenshots/figure-21-2.png)

**Figure 21.3:** Responsive test: Device Mode at iPhone SE (375 × 667) shows the navigation stacked under the title, the hero image scaled

![Figure 21.3](screenshots/figure-21-3.png)

**Figure 21.4:** Responsive test: iPad Mini (768 × 1024) shows the hero image scaled down and the event cards in a two-column grid

![Figure 21.4](screenshots/figure-21-4.png)

**Figure 21.5:** Responsive test: desktop width shows the event cards in a three-column grid

![Figure 21.5](screenshots/figure-21-5.png)

**Figure 21.6:** Before optimization: Network tab sorted by size lists hero.jpg (2,221 kB), showcase.jpg (1,334 kB), music.jpg (1,314 kB)

![Figure 21.6](screenshots/figure-21-6.png)

**Figure 21.7:** After optimization: the images are WebP files of about 22–27 kB each, and styles.css has dropped from 1.4 kB to 1.0 kB

![Figure 21.7](screenshots/figure-21-7.png)

**Figure 21.8:** VS Code: after/index.html loads app.js with the defer attribute (line 9), so the script no longer blocks page rendering

![Figure 21.8](screenshots/figure-21-8.png)

**Figure 21.9:** VS Code: after/index.html references the optimized WebP card images (talk.webp, music.webp, showcase.webp) with

![Figure 21.9](screenshots/figure-21-9.png)

## Viva-Voce Questions

**Q1. Why is cross-browser testing necessary?**  
Ans: Different browsers may interpret CSS and JavaScript differently, so testing ensures every user sees a working page.

**Q2. What does loading="lazy" do?**  
Ans: It delays loading an image until it is near the visible area, which saves bandwidth and speeds up the first load.

**Q3. What is the effect of the defer attribute on a script?**  
Ans: The script is downloaded in parallel but executed only after the HTML has been parsed, so it does not block rendering.
