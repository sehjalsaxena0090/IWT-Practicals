# Program 17: CSS Transforms, Transitions and Animations

**Course:** Introduction to Web Technologies (26CSE0106)  
**Name:** Sehjal Saxena | **Roll No.:** 2610990090 | **Group:** G9

**Title of program:** Develop a website by applying CSS transforms, transitions, and keyframe animations to images, buttons, cards, and other interface elements.

## Objective

To apply CSS transforms, transitions and keyframe animations to cards, buttons, images and other interface elements.

## Requirements

- Computer with a text editor such as Visual Studio Code.
- A modern web browser (Chrome, Firefox or Edge).
- An image file campus.jpg in the same folder as the HTML file.

## Files

- [`motion.html`](motion.html)

Open the HTML file in any modern browser (or run a local server such as `python -m http.server`).

> **Note:** campus.jpg is a placeholder image.

## Observation & Result

The card lifted, the button scaled and the image rotated smoothly on hover, and the "New course" badge pulsed continuously using the keyframe animation.

## Output Screenshots

**Figure 17.1:** Transitions and animation; the card is lifted on :hover (motion.html)

![Figure 17.1](screenshots/figure-17-1.png)

## Viva-Voce Questions

**Q1. What is the difference between a transition and an animation?**  
Ans: A transition animates between two states when a property changes (such as on hover), while an animation uses @keyframes to run a multi-step sequence that can repeat automatically.

**Q2. Which CSS property is used to rotate an element?**  
Ans: The transform property with the rotate() function, for example transform: rotate(4deg).

**Q3. What does animation-direction: alternate do?**  
Ans: It makes the animation play forwards and then backwards on alternate cycles.
