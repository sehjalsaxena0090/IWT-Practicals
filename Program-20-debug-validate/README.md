# Program 20: Fix and Validate HTML/CSS Errors

**Course:** Introduction to Web Technologies (26CSE0106)  
**Name:** Sehjal Saxena | **Roll No.:** 2610990090 | **Group:** G9

**Title of program:** Identify and correct HTML and CSS errors on a college website using Browser Developer Tools, and validate the corrected code.

## Objective

To diagnose common HTML and CSS errors using Browser Developer Tools, correct them and validate the corrected code.

## Requirements

- Computer with a text editor such as Visual Studio Code.
- Google Chrome, Firefox or Edge with Developer Tools (Console, Elements and Network tabs).
- W3C Markup Validator (https://validator.w3.org/) and W3C CSS Validator (https://jigsaw.w3.org/css-validator/).

## Files

- [`index.html`](index.html)
- [`styles.css`](styles.css)

Open the HTML file in any modern browser (or run a local server such as `python -m http.server`).

> **Note:** campus.jpg and courses.html are placeholders so the links resolve. Only the corrected version is in the PDF, so the original broken page is not included (see the Before screenshots).

## Observation & Result

Errors in the college webpage were identified using Browser Developer Tools, the HTML and CSS were corrected, and the corrected code passed validation with no console errors.

## Output Screenshots

**Figure 20.1:** Before: Console tab of the broken page reporting two failed resources, style.css and campus1.jpg

![Figure 20.1](screenshots/figure-20-1.png)

**Figure 20.2:** Before: Network tab shows index.html loading (200) while style.css and campus1.jpg fail, exposing the wrong stylesheet

![Figure 20.2](screenshots/figure-20-2.png)

**Figure 20.3:** Before: Device Mode (iPhone SE, 375 × 667) shows the broken page unstyled, with a broken-image icon, because the

![Figure 20.3](screenshots/figure-20-3.png)

**Figure 20.4:** After: corrected page at desktop width with styles.css applied and campus.jpg displayed

![Figure 20.4](screenshots/figure-20-4.png)

**Figure 20.5:** After: Network tab shows index.html, styles.css and campus.jpg (32.0 kB) all returning status 200

![Figure 20.5](screenshots/figure-20-5.png)

**Figure 20.6:** After: Device Mode (iPhone SE, 375 × 667) shows the corrected page fitting the narrow screen, with the image inside the

![Figure 20.6](screenshots/figure-20-6.png)

**Figure 20.7:** After: W3C Nu Html Checker on the corrected index.html (text input) reports "Document checking completed. No errors or

![Figure 20.7](screenshots/figure-20-7.png)

**Figure 20.8:** After: W3C CSS Validator on the corrected stylesheet (text-area input) reports "Congratulations! No Error Found" (CSS

![Figure 20.8](screenshots/figure-20-8.png)

## Viva-Voce Questions

**Q1. How can you find a broken image path using Developer Tools?**  
Ans: Open the Network tab and reload the page; the missing image appears as a failed request with a 404 status, and the Console also reports it.

**Q2. Why should HTML and CSS be validated?**  
Ans: Validation confirms that the code follows the standards, which reduces browser compatibility problems and makes errors easier to find.

**Q3. What is the purpose of max-width: 100% on images?**  
Ans: It prevents an image from becoming wider than its container, so it scales down on small screens.
