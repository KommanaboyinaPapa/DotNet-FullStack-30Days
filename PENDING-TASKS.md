# Pending Tasks Checklist

This list includes unfinished or unverified work found against the trainer's seven published assignments. It does not mark the existing completed exercises for recreation. The initial audit made no source changes; the dashboard marked complete below was implemented and verified afterward.

## 1. Complete the HTML course table

- [ ] Update `HTML/Basics/task-2-table.html`.
- **Objective:** Demonstrate both row and column merging and column grouping.
- **Guidance:** Add a sensible `rowspan` for shared values such as faculty or delivery mode; add `<colgroup>` with `<col>` elements. Keep existing rows, images and fee footer.
- **Verify:** Open the page and check that merged cells align correctly and the grouped columns are identifiable in the markup.
- **Command:** `start .\HTML\Basics\task-2-table.html`
- **Commit message:** `fix: complete course table merge and column grouping`

## 2. Browser-test the multimedia page

- [ ] Test `HTML/Practice/task-4-multimedia.html`.
- **Objective:** Confirm remote audio/video, YouTube embeds and the map render and play.
- **Guidance:** Test online in a browser, record any dead or blocked source URL, and only replace a failing URL with an appropriate working resource.
- **Verify:** Both audio controls play; both videos play; YouTube iframes and map appear. This remains NEEDS TESTING until performed.
- **Command:** `start .\HTML\Practice\task-4-multimedia.html`
- **Commit message:** `test: verify multimedia page resources`

## 3. Build the responsive portfolio

- [ ] Create the Day 3 portfolio under `CSS/Fundamentals/` (for example `CSS/Fundamentals/portfolio.html` and `CSS/Fundamentals/portfolio.css`).
- **Objective:** Complete the portfolio assignment without frameworks.
- **Concepts:** HTML sections, external CSS, box model, borders/shadows, overflow, background properties, display, Flexbox, Grid, transforms, keyframes, five position values and responsive media queries.
- **Guidance:** Include header/navigation, profile, at least six skills, three projects, three achievements and contact details. Build on existing Flexbox/Grid/transform examples rather than replacing them.
- **Verify:** Serve the workspace and inspect desktop/tablet/mobile widths; verify all sections and required CSS properties.
- **Commands:**

  ```powershell
  Set-Location C:\Users\megha\OneDrive\Desktop\HTML-Tasks
  python -m http.server 8080
  ```

  Open the new page at its path under `http://localhost:8080/`.
- **Commit message:** `feat: add responsive personal portfolio`

## 4. Finish JavaScript fundamentals and array methods

- [ ] Complete `JavaScript/Fundamentals/javascript-fundamentals.html` and add the required external script beside it, such as `JavaScript/Fundamentals/script.js`.
- **Objective:** Meet Day 4's student-information and JavaScript-fundamentals requirements.
- **Concepts:** Tokens, `var`/`let`/`const`, redeclaration/reassignment, hoisting and TDZ, primitive/object types, arrays and built-in methods.
- **Guidance:** Move the current inline examples into external JavaScript; include a student example with at least ten names and separately show all required methods: `push`, `pop`, `shift`, `unshift`, `slice`, `splice`, `indexOf`, `includes`, `join`, `concat`, `reverse`, `sort`, `forEach`, `map`, `filter`, and `find`.
- **Verify:** Check syntax and run the external script; inspect console output for each array operation and hoisting example.
- **Commands:**

  ```powershell
  node --check .\JavaScript\Fundamentals\script.js
  node .\JavaScript\Fundamentals\script.js
  ```

- **Commit message:** `feat: complete JavaScript fundamentals assignment`

## 5. Complete the GitHub profile README assignment

- [ ] Verify/create the personal profile repository; no project source file path can be confirmed from this workspace.
- **Objective:** Satisfy Day 4's separate GitHub profile README task.
- **Guidance:** Include About Me, skills, statistics, streak, at least three repository highlights and contact links as the assignment specifies. The workspace `README.md` is a project README and does not complete this.
- **Verify:** Check that the README is displayed on the profile page and links/images load. Do not expose private contact details or credentials.
- **Commit message:** `docs: add GitHub profile README`

## 6. Complete the authentication application

- [ ] Complete or build the Day 5 implementation while preserving `Projects/Student-Portal/` as existing work.
- **Paths:** Prefer a separate project such as `JavaScript/User-Authentication/register.html`, `login.html`, `home.html`, `css/style.css`, and `js/register.js`, `login.js`, `home.js`.
- **Objective:** Implement registration, login, protected home and logout.
- **Concepts:** DOM selection/manipulation, validation, all three event-handling styles, Local Storage and Session Storage.
- **Guidance:** Use username login, localStorage for registrations, sessionStorage for the active session, redirect unauthenticated home access to login, clear session on logout, and demonstrate required storage methods. Keep the existing portal untouched until implementation is approved. Passwords in Local Storage are unsafe; use test-only credentials.
- **Verify:** Register; test invalid and valid login; open home directly while logged out; refresh while logged in; logout; confirm session clearing. Test all required click, keyboard, mouse and form event approaches.
- **Commands:**

  ```powershell
  Set-Location C:\Users\megha\OneDrive\Desktop\HTML-Tasks
  python -m http.server 8080
  ```

  Open the register page under `http://localhost:8080/JavaScript/User-Authentication/`.
- **Commit message:** `feat: complete registration and session authentication flow`

## 7. DummyJSON User Management Dashboard — COMPLETED

- [x] Implemented in the existing Fetch API task folder:
  - `JavaScript/Advanced/Fetch-API/User-Management/index.html`
  - `JavaScript/Advanced/Fetch-API/User-Management/style.css`
  - `JavaScript/Advanced/Fetch-API/User-Management/app.js`
  - `JavaScript/Advanced/Fetch-API/User-Management/README.md`
- **Verified:** API returned 208 users; all requested search/filter/sort/reset and pagination interactions worked; no-match message, details dialog, summary counts, refresh and responsive table scrolling worked.
- **Error/loading checks:** Confirmed the loading indicator and disabled refresh control during a delayed request; simulated offline and HTTP 503 errors and confirmed useful error messages and successful recovery.
- **Syntax:** `node --check .\JavaScript\Advanced\Fetch-API\User-Management\app.js` passed.
- **Commit message:** `feat: build DummyJSON user management dashboard`

## 8. Verify TypeScript OOP against the trainer diagrams

- [ ] Obtain a readable copy of the Day 7 diagram image from the trainer; the public image request failed at the transport layer during this audit.
- **Files to compare:** `TypeScript/Data-Types/Inheritance/singleinheritance.ts`, `multilevelinheritance.ts`, `hierarchical-inheritance.ts`, `multipleinheritance.ts`, `hybridinheritance.ts`, and `TypeScript/Data-Types/polymorphism.ts`.
- **Objective:** Verify exact class names, fields, methods and parent-child relationships before changing any code.
- **Concepts:** `extends`, `implements`, constructors, `super()`, interfaces, abstract class, overriding and runtime dispatch.
- **Guidance:** Current examples compile/run individually, but exact diagram compliance is unknown. Do not rewrite them until comparing the diagram. Add module boundaries (for example `export {}`) if the goal is compiling all examples together; the current combined TypeScript compile has global `Test`/`p` collisions.
- **Verify:** Compile each file and execute generated JavaScript; then run a project-wide compile after module boundaries are addressed and compare console output to the diagrams/teacher expectations.
- **Command example:**

  ```powershell
  Set-Location C:\Users\megha\OneDrive\Desktop\HTML-Tasks
  tsc --target ES2020 .\TypeScript\Data-Types\Inheritance\singleinheritance.ts --outDir .\TypeScript\Data-Types\JavaScript-Output
  node .\TypeScript\Data-Types\JavaScript-Output\Inheritance\singleinheritance.js
  ```

- **Commit message:** `fix: align TypeScript OOP examples with trainer diagrams`

## Supplemental gaps (not confirmed as trainer assignments)

The trainer's `Tasks` folder does not contain separate assignment documents for modules, error handling, TypeScript encapsulation, or a .NET backend. The workspace does contain empty JavaScript module/error-handling placeholders, and no meaningful TypeScript encapsulation example. Keep these out of the required checklist unless the trainer confirms they are part of the curriculum.

## Highest-priority next task

**Build the Day 6 DummyJSON User Management Dashboard.** It is a standalone, substantial JavaScript deliverable and currently only basic fetch examples exist; the required search, filters, sorting, pagination and robust loading/error behavior are all absent. It also exercises the API/DOM skills most directly useful for an upcoming hackathon.

