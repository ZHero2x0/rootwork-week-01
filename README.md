# Personal Developer Portfolio

An interactive, responsive developer portfolio built with HTML, CSS and JavaScript.

## How to Run

Open `index.html` in a browser. The CSS and JavaScript files are linked externally, with JavaScript loaded using `defer`.

## What I Learned

1. DOM vs HTML: HTML provides the page structure, while the DOM is the browser's representation of that structure. JavaScript uses the DOM to access and update page elements.

2. Event listeners vs inline handlers: Event listeners allow me to separate JavaScript behaviour from HTML and respond to actions such as clicks and form submissions.

3. preventDefault(): I use it to stop the form's default submission behaviour and prevent the page from reloading since this is a demo form.

4. Validation messages: JavaScript checks the form fields and displays individual error messages by updating their text and visibility. A success message appears when all fields are valid.

5. aria-expanded: It communicates whether the mobile navigation menu is open or closed to assistive technologies.

6. Debugging: I initially applied the theme attribute to the toggle button instead of the HTML element. I also had to address keyboard access to the mobile menu when it was visually closed.

## Implementation Decisions

- Used CSS variables to make switching between light and dark themes easier.
- Added a responsive navigation menu with keyboard support, including Escape to close it.
- Used custom form validation to provide clear, field-specific feedback without submitting data to a server.

## Responsive Testing

Tested layout targets:

- 375px: Mobile layout, navigation toggle and form usability.
- 768px: Mobile breakpoint and navigation behaviour.
- 1440px: Desktop navigation alignment and overall layout.

## Limitations

The contact form is a demonstration only. It validates user input and displays a success message but does not actually send emails or store submissions.

## AI Usage Disclosure

AI assistance was used for explanations, debugging and implementation guidance.

- Accepted: The suggestion to use the `inert` property to prevent keyboard access to the closed mobile navigation.
- Modified: The theme-toggle icon approach was adapted to use a single lightbulb icon that switches between solid and regular styles.
- All final code was reviewed and adjusted as part of my implementation.
