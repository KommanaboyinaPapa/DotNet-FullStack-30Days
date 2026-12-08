// var is included here to demonstrate an older way to declare a variable.
var portalName = "Student Portal";
const storageKey = "studentPortalStudents";
const app = document.getElementById("app");
const messageBox = document.getElementById("message");
let students = [];
let currentStudent = null;
let storageReady = true;

// An IIFE runs this setup code once when the script loads.
(function startPortal() {
    document.title = portalName;
    document.getElementById("current-year").textContent = new Date().getFullYear();
    students = loadStudents();

    // The window object is part of the browser object model (BOM).
    window.addEventListener("hashchange", renderCurrentView);
    document.querySelector("nav").addEventListener("click", function (event) {
        const link = event.target.closest("a[data-view]");
        if (link) {
            clearMessage();
        }
    });

    renderCurrentView();
})();

function loadStudents() {
    try {
        const savedStudents = window.localStorage.getItem(storageKey);
        if (savedStudents === null) {
            return [];
        }

        const parsedStudents = JSON.parse(savedStudents);
        if (!Array.isArray(parsedStudents)) {
            throw new Error("Saved student data is not a list.");
        }

        return parsedStudents.filter(function (student) {
            return student && typeof student.name === "string" &&
                typeof student.email === "string" &&
                typeof student.password === "string";
        });
    } catch (error) {
        storageReady = false;
        showMessage("Student data could not be read from this browser. Check browser storage and reload the page.", "error");
        return [];
    }
}

function saveStudents() {
    try {
        window.localStorage.setItem(storageKey, JSON.stringify(students));
        return true;
    } catch (error) {
        showMessage("Student data could not be saved. Check that browser storage is enabled and has space.", "error");
        return false;
    }
}

function renderCurrentView() {
    const view = window.location.hash.slice(1) || "login";
    const supportedViews = ["login", "register", "home"];
    const selectedView = supportedViews.includes(view) ? view : "login";

    document.querySelectorAll("nav a[data-view]").forEach(function (link) {
        if (link.dataset.view === selectedView) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });

    if (selectedView === "register") {
        renderRegister();
    } else if (selectedView === "home") {
        renderHome();
    } else {
        renderLogin();
    }
}

function renderLogin() {
    app.innerHTML = `
        <h2>Welcome back</h2>
        <p class="card-description">Enter your student account details to continue.</p>
        <form id="login-form">
            <div class="form-field">
                <label for="login-email">Email</label>
                <input id="login-email" name="email" type="email" autocomplete="email" required>
            </div>
            <div class="form-field">
                <label for="login-password">Password</label>
                <input id="login-password" name="password" type="password" autocomplete="current-password" minlength="6" required>
            </div>
            <button class="primary-button" type="submit">Login</button>
        </form>
        <p class="form-switch">New here? <a href="#register">Create an account</a></p>
    `;

    // This anonymous function handles the form's submit event.
    document.getElementById("login-form").addEventListener("submit", function (event) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const email = String(formData.get("email")).trim().toLowerCase();
        const password = String(formData.get("password"));

        // This function expression is used to find the matching account.
        const findStudent = function (student) {
            return student.email.toLowerCase() === email && student.password === password;
        };
        currentStudent = students.find(findStudent) || null;

        if (!currentStudent) {
            showMessage("We couldn't find an account with those details. Check your email and password or register.", "error");
            return;
        }

        clearMessage();
        window.location.hash = "home";
    });
}

function renderRegister() {
    app.innerHTML = `
        <h2>Create your account</h2>
        <p class="card-description">Fill in your details to make a student account.</p>
        <form id="register-form">
            <div class="form-field">
                <label for="register-name">Name</label>
                <input id="register-name" name="name" type="text" autocomplete="name" maxlength="60" required>
            </div>
            <div class="form-field">
                <label for="register-email">Email</label>
                <input id="register-email" name="email" type="email" autocomplete="email" required>
            </div>
            <div class="form-field">
                <label for="register-password">Password</label>
                <input id="register-password" name="password" type="password" autocomplete="new-password" minlength="6" required>
            </div>
            <div class="form-field">
                <label for="confirm-password">Confirm password</label>
                <input id="confirm-password" name="confirmPassword" type="password" autocomplete="new-password" minlength="6" required>
            </div>
            <button class="primary-button" type="submit">Register</button>
        </form>
        <p class="form-switch">Already registered? <a href="#login">Login</a></p>
    `;

    document.getElementById("register-form").addEventListener("submit", function (event) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const name = String(formData.get("name")).trim();
        const email = String(formData.get("email")).trim().toLowerCase();
        const password = String(formData.get("password"));
        const confirmPassword = String(formData.get("confirmPassword"));

        if (!name) {
            showMessage("Please enter your name.", "error");
            return;
        }

        if (password !== confirmPassword) {
            showMessage("The passwords do not match. Please try again.", "error");
            return;
        }

        if (!storageReady) {
            showMessage("Registration is unavailable because browser storage could not be read.", "error");
            return;
        }

        const emailAlreadyUsed = students.some(function (student) {
            return student.email.toLowerCase() === email;
        });
        if (emailAlreadyUsed) {
            showMessage("An account with this email already exists. Please login instead.", "error");
            return;
        }

        // An object holds one student's details; the array contains all accounts.
        const newStudent = {
            name: name,
            email: email,
            password: password,
            joined: new Date().toLocaleDateString()
        };
        students.push(newStudent);

        if (!saveStudents()) {
            students.pop();
            return;
        }

        currentStudent = newStudent;
        clearMessage();
        window.location.hash = "home";
    });
}

function renderHome() {
    if (!currentStudent) {
        app.innerHTML = `
            <h2>Student home</h2>
            <p class="card-description">Login to see your student details here.</p>
            <a class="secondary-button" href="#login">Go to Login</a>
        `;
        return;
    }

    app.innerHTML = `
        <div class="home-heading">
            <div>
                <h2 id="welcome-heading"></h2>
                <p>Here are the details saved in your student account.</p>
            </div>
            <button id="logout-button" class="secondary-button" type="button">Logout</button>
        </div>
        <dl id="student-details" class="details-list"></dl>
        <section class="directory" aria-label="Student directory">
            <h3>Student directory</h3>
            <p id="directory-summary"></p>
        </section>
    `;

    // textContent safely adds student-provided text to the page.
    document.getElementById("welcome-heading").textContent = "Welcome, " + currentStudent.name + "!";
    const detailsList = document.getElementById("student-details");

    // A generator yields each detail pair for the page to display.
    function* studentDetails(student) {
        yield ["Name", student.name];
        yield ["Email", student.email];
        yield ["Joined", student.joined || "Not available"];
    }

    // This nested helper creates a label/value pair in the details list.
    function addDetail(label, value) {
        const term = document.createElement("dt");
        const description = document.createElement("dd");
        term.textContent = label;
        description.textContent = value;
        detailsList.append(term, description);
    }

    for (const detail of studentDetails(currentStudent)) {
        addDetail(detail[0], detail[1]);
    }

    // map(), filter(), and reduce() demonstrate common array methods.
    const studentNames = students
        .map((student) => student.name)
        .filter((name) => name.trim().length > 0);
    const totalStudents = students.reduce(function (total, student) {
        return total + (student.name.trim() ? 1 : 0);
    }, 0);
    document.getElementById("directory-summary").textContent =
        totalStudents + (totalStudents === 1 ? " account registered: " : " accounts registered: ") +
        (studentNames.length ? studentNames.join(", ") : "No student names yet.");

    document.getElementById("logout-button").addEventListener("click", () => {
        currentStudent = null;
        clearMessage();
        window.location.hash = "login";
    });
}

// Higher-order function: it receives another function and gives it the message box.
function updateMessage(callback) {
    callback(messageBox);
}

function showMessage(text, type) {
    updateMessage(function (element) {
        element.textContent = text;
        element.className = type === "error" ? "message error" : "message";
        element.hidden = false;
    });
}

function clearMessage() {
    updateMessage((element) => {
        element.textContent = "";
        element.hidden = true;
        element.className = "message";
    });
}
