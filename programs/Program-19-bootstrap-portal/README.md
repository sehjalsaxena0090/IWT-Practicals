# Program 19: Student Portal using Bootstrap Components

**Course:** Introduction to Web Technologies (26CSE0106)  
**Name:** Sehjal Saxena | **Roll No.:** 2610990090 | **Group:** G9

**Title of program:** Build a student portal interface using Bootstrap Navbar, responsive navigation, forms, buttons, cards, and grid components.

## Objective

To build a responsive student portal using Bootstrap components: navbar, forms, buttons, cards and the grid.

## Requirements

- Computer with a text editor such as Visual Studio Code.
- A modern web browser (Chrome, Firefox or Edge).
- Internet connection to load Bootstrap 5.3.3 CSS and JavaScript from the CDN.

## Files

- [`portal_bootstrap.html`](portal_bootstrap.html)

Open the HTML file in any modern browser (or run a local server such as `python -m http.server`).

## Observation & Result

The Bootstrap student portal displayed a navbar that collapsed on small screens, two course cards in a responsive grid, and a styled email form with a submit button.

## Output Screenshots

**Figure 19.1:** Bootstrap student portal at desktop width (portal_bootstrap.html)

![Figure 19.1](screenshots/figure-19-1.png)

**Figure 19.2:** Mobile width (500 px-wide window) with the navbar toggler expanded

![Figure 19.2](screenshots/figure-19-2.png)

## Viva-Voce Questions

**Q1. Which class makes a Bootstrap navbar collapse on small screens?**  
Ans: navbar-expand-lg keeps the menu expanded on large screens only, and the navbar-toggler button with data-bs-toggle="collapse" opens it on smaller screens.

**Q2. Why is the Bootstrap JavaScript bundle included?**  
Ans: Interactive components such as the collapsible navbar depend on it to work.

**Q3. What is the use of the h-100 class on cards?**  
Ans: It makes the cards in a row the same height.
