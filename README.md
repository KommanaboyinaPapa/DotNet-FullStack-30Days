# HTML, CSS, JavaScript, and TypeScript Learning Tasks

This repository organizes frontend learning exercises by technology. The Student Portal is kept as a separate, complete browser project.

## Repository structure

```text
HTML-Tasks/
├── README.md
├── HTML/
│   ├── Basics/
│   │   ├── task-1-lists.html
│   │   └── task-2-table.html
│   ├── Forms/
│   │   └── task-3-registration-form.html
│   └── Practice/
│       └── task-4-multimedia.html
├── CSS/
│   └── Fundamentals/
│       ├── task-1-css-text-properties.html
│       ├── task-2-css-selectors.html
│       ├── task-2-css-selectors-variant.html
│       ├── task-3-display-properties.html
│       ├── task-4-flexbox.html
│       ├── task-5-grid.html
│       └── task-6-transform-animation-media.html
├── JavaScript/
│   ├── Fundamentals/
│   │   ├── array-higher-order-methods.js
│   │   ├── index.html
│   │   └── javascript-fundamentals.html
│   └── Advanced/
│       ├── Error-Handling/
│       │   └── error-handling.js
│       ├── Fetch-API/
│       │   ├── fetch-api.js
│       │   ├── index.html
│       │   ├── products.html
│       │   └── products.js
│       ├── Modules/
│       │   ├── app.js
│       │   └── math.js
│       └── Promise/
│           └── promise.js
├── TypeScript/
│   ├── Data-Types/
│   │   └── datatypes.ts
│   └── JavaScript-Output/
│       └── Data-Types/
│           └── datatypes.js
└── Projects/
    └── Student-Portal/
        ├── index.html
        ├── script.js
        └── style.css
```

Only topic folders with relevant exercises are included; empty categories such as DOM or TypeScript Advanced were not created.

## HTML and CSS exercises

HTML examples cover lists and text formatting, student course tables, registration forms, and multimedia elements. CSS assignments cover text and color properties, selectors, display behavior, Flexbox, Grid, transforms, animations, and media queries.

Both CSS selector assignments are preserved. The variant has a small difference in the registration input markup.

The table and multimedia exercises use remote images, audio, video, and embeds, so those resources require an internet connection.

## JavaScript exercises

`JavaScript/Fundamentals/` contains introductory examples and higher-order array methods. The advanced exercises are grouped by Promise, Fetch API, error handling, and modules. The HTML pages are kept beside the JavaScript files they load.

`JavaScript/Advanced/Modules/app.js`, `math.js`, and `JavaScript/Advanced/Error-Handling/error-handling.js` are currently empty placeholders. No import/export statements or error-handling implementation currently exist, so those behaviors cannot yet be tested.

The Fetch examples call external APIs and require an internet connection.

## TypeScript

`TypeScript/Data-Types/datatypes.ts` is the TypeScript exercise. Its JavaScript output is kept separately in `TypeScript/JavaScript-Output/Data-Types/`.

## Student Portal

Open `Projects/Student-Portal/index.html` in a browser or serve the repository with a local development server. The portal demonstrates client-side registration, login, and navigation, with account data stored in browser local storage. Do not use a real password; this project has no server-side authentication or storage.

## Running the examples

Open the relevant HTML file directly or use a local server such as the VS Code Live Server extension. The Fetch API examples need network access. The Promise example can also be run with Node.js.

---

**Repository:** [DotNet-FullStack-30Days](https://github.com/KommanaboyinaPapa/DotNet-FullStack-30Days)

**Author:** Kommanaboyina Papa
