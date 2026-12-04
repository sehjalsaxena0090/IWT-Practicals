# Program 22: Deploying a Static Site on GitHub Pages

**Course:** Introduction to Web Technologies (26CSE0106)  
**Name:** Sehjal Saxena | **Roll No.:** 2610990090 | **Group:** G9

**Title of program:** Deploy a tested and optimized static website on GitHub Pages by creating and configuring the repository and uploading the required website files.

## Objective

To publish a tested and optimized static website on the Internet using GitHub Pages.

## Requirements

- A GitHub account and a modern web browser.
- The tested static website files: index.html, styles.css, app.js and images.
- Internet connection.

## Files

- [`college-event-site/index.html`](college-event-site/index.html)

Open the HTML file in any modern browser (or run a local server such as `python -m http.server`).

> **Note:** college-event-site/ is the **reconstructed** site that was deployed (the PDF shows only screenshots of the repository and the live page).

## Observation & Result

The static website was published using GitHub Pages and was accessible through the published URL with all links, images and layout working correctly. The published site is live at https://sehjalsaxena.github.io/college-event-site/.

## Output Screenshots

**Figure 22.1:** Step 1: new public repository sehjalsaxena/college-event-site created on GitHub

![Figure 22.1](screenshots/figure-22-1.png)

**Figure 22.2:** Step 2: website files uploaded to the root of the main branch: index.html, styles.css, app.js and the images folder

![Figure 22.2](screenshots/figure-22-2.png)

**Figure 22.3:** Step 3: Settings > Pages configured with Deploy from a branch, branch main and folder / (root)

![Figure 22.3](screenshots/figure-22-3.png)

**Figure 22.4:** Step 4: deployed website opened at https://sehjalsaxena.github.io/college-event-site/, with the live URL visible in the

![Figure 22.4](screenshots/figure-22-4.png)

## Viva-Voce Questions

**Q1. What is a static website?**  
Ans: A website whose pages are fixed files delivered as stored, without server-side processing for each request.

**Q2. Why must the main page be named index.html?**  
Ans: Web servers, including GitHub Pages, load index.html by default when a folder URL is requested.

**Q3. Where do you enable GitHub Pages for a repository?**  
Ans: In the repository Settings under Pages, by choosing Deploy from a branch and selecting the main branch and the root folder.
