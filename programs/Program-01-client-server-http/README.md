# Program 1: Client-Server Architecture & HTTP using Developer Tools

**Course:** Introduction to Web Technologies (26CSE0106)  
**Name:** Sehjal Saxena | **Roll No.:** 2610990090 | **Group:** G9

**Title of program:** Explain Client-Server Architecture and observe HTTP Requests and Responses using Browser Developer Tools.

## Objective

To understand the client-server architecture of the web and to inspect HTTP requests and responses using the Network tab of the browser Developer Tools.

## Requirements

- Computer with an active Internet connection.
- Google Chrome, Mozilla Firefox or Microsoft Edge (latest version) with Developer Tools.
- Any public webpage (for example, https://developer.mozilla.org/) for observation.

> **Note:** This experiment is done in the browser (Developer Tools > Network tab), so there is no source code, only screenshots.

## Observation & Result

HTTP requests and responses were examined using Browser Developer Tools, and the client-server request-response cycle was verified.

## Output Screenshots

**Figure 1.1:** Network tab: requests recorded while loading https://developer.mozilla.org/ (Disable cache enabled)

![Figure 1.1](screenshots/figure-1-1.png)

**Figure 1.2:** Headers of the document request: Request URL, GET method and 200 OK status

![Figure 1.2](screenshots/figure-1-2.png)

**Figure 1.3:** Request for a non-existent page returns 404 Not Found

![Figure 1.3](screenshots/figure-1-3.png)

## Viva-Voce Questions

**Q1. What is the role of the client and the server in the web?**  
Ans: The client (browser) requests resources and displays them, while the server stores the resources and sends them back as HTTP responses.

**Q2. What is the difference between status codes 200 and 304?**  
Ans: 200 means the full resource was returned by the server, whereas 304 means the browser's cached copy is still valid so no body is sent.

**Q3. What is the difference between the GET and POST methods?**  
Ans: GET retrieves a resource and places parameters in the URL, whereas POST sends data in the request body, commonly for form submission.
