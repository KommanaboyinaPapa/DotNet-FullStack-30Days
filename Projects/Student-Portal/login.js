(function () {
    "use strict";

    const form = document.getElementById("login-form");
    const message = document.getElementById("message");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const formData = new FormData(form);
        const email = String(formData.get("email") || "");
        const password = String(formData.get("password") || "");
        const student = window.StudentAuth.findStudent(email, password);

        if (!student) {
            window.StudentAuth.showMessage(
                message,
                "Email or password is incorrect.",
                "error"
            );
            return;
        }

        if (!window.StudentAuth.saveSession(student)) {
            window.StudentAuth.showMessage(
                message,
                "Login could not be saved. Check browser storage.",
                "error"
            );
            return;
        }

        window.location.href = "home.html";
    });
})();
