# Program 10: Accessible College Webpage

**Course:** Introduction to Web Technologies (26CSE0106)  
**Name:** Sehjal Saxena | **Roll No.:** 2610990090 | **Group:** G9

**Title of program:** Improve the college/student webpage by implementing semantic HTML elements, meaningful labels, alternative text for images, accessible form controls, keyboard-friendly navigation, and appropriate accessibility features to make the webpage usable by a wider range of users.

## Objective

To improve the accessibility of a college webpage using semantic markup, labels, alternative text, keyboard navigation and visible focus styles.

## Requirements

- Computer with a text editor such as Visual Studio Code.
- A modern web browser (Chrome, Firefox or Edge) and a college-logo.png image in the same folder.
- Basic knowledge of HTML and CSS.

## Files

- [`accessible.html`](accessible.html)

Open the HTML file in any modern browser (or run a local server such as `python -m http.server`).

> **Note:** college-logo.png is a placeholder logo.

## Observation & Result

The college webpage was made accessible using semantic elements, alternative text, a labelled form, a skip link and visible keyboard focus, and it could be operated fully with the keyboard.

## Output Screenshots

**Figure 10.1:** Accessible college page (accessible.html)

![Figure 10.1](screenshots/figure-10-1.png)

**Figure 10.2:** Keyboard navigation: pressing Tab reveals the "Skip to main content" link

![Figure 10.2](screenshots/figure-10-2.png)

## Viva-Voce Questions

**Q1. Why is alternative text required for images?**  
Ans: Screen reader users hear the alt text instead of seeing the image, and it is shown if the image fails to load.

**Q2. What is the purpose of a skip link?**  
Ans: It lets keyboard and screen reader users jump directly to the main content without tabbing through the navigation each time.

**Q3. Why should the focus outline never be removed?**  
Ans: The outline shows keyboard users which element is currently active; removing it makes navigation impossible to follow.
