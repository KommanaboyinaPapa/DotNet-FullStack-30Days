# HTML Fundamentals Assignment

This project contains four beginner HTML pages covering lists and text formatting, a course information table, a student registration form, and multimedia elements. It is built with HTML only; there are no CSS stylesheets or JavaScript files.

## Project structure

```text
HTML-Tasks/
├── README.md
├── task-1-lists.html
├── task-2-table.html
├── task-3-registration-form.html
└── task-4-multimedia.html
```

## Tasks

### Task 1 – Lists and text formatting

`task-1-lists.html` demonstrates ordered, unordered, description, and nested lists, along with HTML text-formatting elements such as `<strong>`, `<em>`, `<sub>`, `<sup>`, and `<mark>`.

### Task 2 – Student course table

`task-2-table.html` presents four courses with course images, headings, course details, and fees. It uses `<thead>`, `<tbody>`, `<tfoot>`, and `colspan`, and displays the total course fees.

The course images are loaded from `placehold.co`, so an internet connection is needed to display them.

### Task 3 – Student registration form

`task-3-registration-form.html` includes personal, account, and educational information fields. It demonstrates labels, fieldsets, legends, text inputs, password inputs, radio buttons, checkboxes, dropdowns, a textarea, and submit/reset buttons.

### Task 4 – Multimedia gallery

`task-4-multimedia.html` contains two images with song titles, two audio players with controls, two video players with controls, two YouTube iframe embeds, and one Google Maps iframe embed.

## HTML concepts practiced

- HTML document structure, page titles, and UTF-8 character encoding
- Headings, paragraphs, and text-formatting elements
- Ordered, unordered, description, and nested lists
- Tables with header, body, and footer sections; table cells spanning columns
- Forms, labels, fieldsets, legends, and common input types
- Images with alternative text, audio and video with controls, and embedded content using iframes

## Run the pages

To view a page directly, open its HTML file in a web browser. Alternatively, to use Visual Studio Code:

1. Open this project folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already installed.
3. In the Explorer, right-click the HTML page you want to view and select **Open with Live Server**.
4. Choose any of the pages:
   - `task-1-lists.html`
   - `task-2-table.html`
   - `task-3-registration-form.html`
   - `task-4-multimedia.html`

Live Server opens the page in your default browser and refreshes it when you save changes.

## Current limitations

- The registration form has no server-side submission destination or data storage. Its submit button does not register or save a student.
- The form does not compare the password and confirmation fields; both are required inputs, but matching is not checked.
- No extra validation beyond the HTML `required` and input-type behavior is implemented.
- The course images are external placeholders rather than project-owned image files.
- The images, audio, video, YouTube embeds, and Google Maps embed in `task-4-multimedia.html` use external sources and may require an internet connection or depend on those providers remaining available.
- Task 1 retains legacy presentation elements such as `<center>` and `<marquee>` from the existing assignment. They are not modern HTML practices and have not been replaced with CSS.
