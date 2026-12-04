# Program 16: Pseudo-classes and Pseudo-elements

**Course:** Introduction to Web Technologies (26CSE0106)  
**Name:** Sehjal Saxena | **Roll No.:** 2610990090 | **Group:** G9

**Title of program:** Develop a webpage with pseudo-classes and pseudo-elements. Use ::before and ::after to insert decorative or functional content without modifying HTML.

## Objective

To demonstrate pseudo-classes and pseudo-elements, and to insert content using ::before and ::after without changing the HTML.

## Requirements

- Computer with a text editor such as Visual Studio Code.
- A modern web browser (Chrome, Firefox or Edge).
- Basic knowledge of HTML and CSS selectors.

## Files

- [`pseudo.html`](pseudo.html)

Open the HTML file in any modern browser (or run a local server such as `python -m http.server`).

## Observation & Result

Pseudo-classes changed the link, list, button and input styles on hover, focus and position, and ::before and ::after inserted "NOTE:" and "(Read carefully)" around the note without any change to the HTML.

## Output Screenshots

**Figure 16.1:** Pseudo-classes and pseudo-elements; the link shows its :hover colour (pseudo.html)

![Figure 16.1](screenshots/figure-16-1.png)

## Viva-Voce Questions

**Q1. What is the difference between a pseudo-class and a pseudo-element?**  
Ans: A pseudo-class selects an element in a certain state (:hover), whereas a pseudo-element styles a part of an element or generated content (::before).

**Q2. Why is the content property required for ::before and ::after?**  
Ans: These pseudo-elements are created only when content is specified; without it nothing is generated.

**Q3. What does li:nth-child(even) select?**  
Ans: It selects every even-numbered list item (2nd, 4th, 6th and so on).
