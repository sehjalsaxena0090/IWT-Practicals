# Program 7: Registration Form with HTML5 Validation

**Course:** Introduction to Web Technologies (26CSE0106)  
**Name:** Sehjal Saxena | **Roll No.:** 2610990090 | **Group:** G9

**Title of program:** Enhance the student registration form by implementing HTML5 validation using required, pattern, min, max, minlength, maxlength, email, and other appropriate attributes.

## Objective

To validate user input in the registration form using the built-in HTML5 validation attributes without JavaScript.

## Requirements

- Computer with a text editor such as Visual Studio Code.
- A modern web browser (Chrome, Firefox or Edge) that supports HTML5 validation.
- Registration form from the previous experiment.

## Files

- [`validated_registration.html`](validated_registration.html)

Open the HTML file in any modern browser (or run a local server such as `python -m http.server`).

## Observation & Result

HTML5 validation attributes were applied to the registration form, and the browser blocked submission and displayed messages for empty, too short, out-of-range and wrongly formatted values.

## Output Screenshots

**Figure 7.1:** Browser output of validated_registration.html

![Figure 7.1](screenshots/figure-7-1.png)

## Viva-Voce Questions

**Q1. What is the purpose of the pattern attribute?**  
Ans: It specifies a regular expression that the input value must match, for example [0-9]{10} accepts exactly ten digits.

**Q2. Why is client-side validation not enough on its own?**  
Ans: Users can bypass browser checks, so the server must validate the data again for security and correctness.

**Q3. How does type="email" help in validation?**  
Ans: The browser automatically checks that the value looks like an email address with an @ symbol and a domain.
