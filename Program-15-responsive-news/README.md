# Program 15: Responsive News Page with Media Queries

**Course:** Introduction to Web Technologies (26CSE0106)  
**Name:** Sehjal Saxena | **Roll No.:** 2610990090 | **Group:** G9

**Title of program:** Create a responsive news webpage for mobile phones, tablets, and desktops using viewport units, relative units, breakpoints, and media queries.

## Objective

To make a news webpage adapt to mobile phones, tablets and desktops using the viewport meta tag, relative units, breakpoints and media queries.

## Requirements

- Computer with a text editor such as Visual Studio Code.
- A modern web browser (Chrome, Firefox or Edge) with device emulation in Developer Tools.
- Basic knowledge of HTML and CSS.

## Files

- [`news.html`](news.html)

Open the HTML file in any modern browser (or run a local server such as `python -m http.server`).

## Observation & Result

The news webpage responded correctly at desktop, tablet and phone widths: two columns on desktop, a single column at 768 px and below, and reduced padding and font size at 480 px.

## Output Screenshots

**Figure 15.1:** News page at desktop width: two-column grid (news.html)

![Figure 15.1](screenshots/figure-15-1.png)

**Figure 15.2:** Same page at mobile width (500 px-wide window): single column via media query

![Figure 15.2](screenshots/figure-15-2.png)

## Viva-Voce Questions

**Q1. Why is the viewport meta tag necessary?**  
Ans: Without it, mobile browsers render the page at a wide virtual width and shrink it, so media queries and responsive layouts do not work properly.

**Q2. What is a breakpoint?**  
Ans: A screen width at which the layout changes, defined using a media query.

**Q3. What does the clamp() function do?**  
Ans: It returns a value that scales with a preferred size but never goes below the minimum or above the maximum.
