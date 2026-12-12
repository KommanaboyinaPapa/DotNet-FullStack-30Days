(function () {
    "use strict";

    const form = document.getElementById("register-form");
    const message = document.getElementById("message");
    const clearButton = document.getElementById("clear-register");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const formData = new FormData(form);
        const name = String(formData.get("name") || "").trim();
        const email = String(formData.get("email") || "")
            .trim()
            .toLowerCase();
        const password = String(formData.get("password") || "");
        const confirmPassword = String(
            formData.get("confirmPassword") || ""
        );

        if (!name) {
            window.StudentAuth.showMessage(
                message,
                "Please enter your name.",
                "error"
            );
            return;
        }

        if (password.length < 6) {
            window.StudentAuth.showMessage(
                message,
                "Password must contain at least 6 characters.",
                "error"
            );
            return;
        }

        if (password !== confirmPassword) {
            window.StudentAuth.showMessage(
                message,
                "The passwords do not match.",
                "error"
            );
            return;
        }

        const students = window.StudentAuth.loadStudents();
        const emailAlreadyUsed = students.some(function (student) {
            return student.email.toLowerCase() === email;
        });

        if (emailAlreadyUsed) {
            window.StudentAuth.showMessage(
                message,
                "An account with this email already exists.",
                "error"
            );
            return;
        }

        const newStudent = {
            name: name,
            email: email,
            password: password,
            joined: new Date().toLocaleDateString()
        };

        students.push(newStudent);

        if (!window.StudentAuth.saveStudents(students)) {
            window.StudentAuth.showMessage(
                message,
                "Registration could not be saved. Check browser storage.",
                "error"
            );
            return;
        }

        window.StudentAuth.showMessage(
            message,
            "Registration successful. Redirecting to login...",
            "success"
        );
        window.setTimeout(function () {
            window.location.href = "login.html";
        }, 500);
    });

    // Property-based event handling: assign a function to onclick.
    clearButton.onclick = function () {
        form.reset();
        window.StudentAuth.showMessage(
            message,
            "Registration form cleared.",
            "success"
        );
    };
})();
