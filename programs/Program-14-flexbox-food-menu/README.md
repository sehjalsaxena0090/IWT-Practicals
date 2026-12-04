# Program 14: Responsive Food Menu using Flexbox

**Course:** Introduction to Web Technologies (26CSE0106)  
**Name:** Sehjal Saxena | **Roll No.:** 2610990090 | **Group:** G9

**Title of program:** Develop a responsive food menu or product catalogue using CSS Flexbox for alignment, spacing, direction, wrapping, and sizing.

## Objective

To create a responsive food menu using CSS Flexbox for alignment, spacing, direction, wrapping and sizing of items.

## Requirements

- Computer with a text editor such as Visual Studio Code.
- A modern web browser (Chrome, Firefox or Edge) with responsive design mode.
- Basic knowledge of HTML and CSS.

## Files

- [`menu.html`](menu.html)

Open the HTML file in any modern browser (or run a local server such as `python -m http.server`).

## Observation & Result

The food menu was laid out with CSS Flexbox; the items were evenly spaced, wrapped on narrow screens and stacked in a single column below 500 px width.

## Output Screenshots

**Figure 14.1:** Food menu on a desktop-width window (menu.html)

![Figure 14.1](screenshots/figure-14-1.png)

**Figure 14.2:** Same page at mobile width (500 px-wide window): Flexbox items wrap

![Figure 14.2](screenshots/figure-14-2.png)

## Viva-Voce Questions

**Q1. What is the main axis and the cross axis in Flexbox?**  
Ans: The main axis is the direction in which items are placed (row or column), and the cross axis is perpendicular to it.

**Q2. What does flex: 1 1 220px mean?**  
Ans: flex-grow is 1, flex-shrink is 1 and the starting size (flex-basis) is 220px.

**Q3. How does flex-wrap help responsiveness?**  
Ans: It lets items move to the next line when there is not enough space, instead of shrinking too much or overflowing.
