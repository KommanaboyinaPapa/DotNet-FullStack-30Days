(function (window) {
    "use strict";

    const STUDENTS_KEY = "studentPortalStudents";
    const SESSION_KEY = "studentPortalSession";

    function loadStudents() {
        try {
            const savedStudents = window.localStorage.getItem(STUDENTS_KEY);
            if (savedStudents === null) {
                return [];
            }

            const parsedStudents = JSON.parse(savedStudents);
            if (!Array.isArray(parsedStudents)) {
                throw new Error("Stored student data is not a list.");
            }

            return parsedStudents.filter(function (student) {
                return student &&
                    typeof student.name === "string" &&
                    typeof student.email === "string" &&
                    typeof student.password === "string";
            });
        } catch (error) {
            return [];
        }
    }

    function saveStudents(students) {
        try {
            window.localStorage.setItem(
                STUDENTS_KEY,
                JSON.stringify(students)
            );
            return true;
        } catch (error) {
            return false;
        }
    }

    function findStudent(email, password) {
        const normalizedEmail = email.trim().toLowerCase();
        return loadStudents().find(function (student) {
            return student.email.toLowerCase() === normalizedEmail &&
                student.password === password;
        }) || null;
    }

    function saveSession(student) {
        try {
            window.sessionStorage.setItem(
                SESSION_KEY,
                JSON.stringify({
                    name: student.name,
                    email: student.email,
                    joined: student.joined
                })
            );
            return true;
        } catch (error) {
            return false;
        }
    }

    function loadSession() {
        try {
            const savedSession = window.sessionStorage.getItem(SESSION_KEY);
            if (savedSession === null) {
                return null;
            }

            const parsedSession = JSON.parse(savedSession);
            if (
                !parsedSession ||
                typeof parsedSession.name !== "string" ||
                typeof parsedSession.email !== "string"
            ) {
                return null;
            }

            return parsedSession;
        } catch (error) {
            return null;
        }
    }

    function clearSession() {
        window.sessionStorage.removeItem(SESSION_KEY);
    }

    function showMessage(element, text, type) {
        element.textContent = text;
        element.className = type === "error"
            ? "message error"
            : "message";
        element.hidden = false;
    }

    function showInlineMessage() {
        const message = document.getElementById("message");
        showMessage(
            message,
            "Inline event handling is working.",
            "success"
        );
    }

    window.StudentAuth = {
        loadStudents: loadStudents,
        saveStudents: saveStudents,
        findStudent: findStudent,
        saveSession: saveSession,
        loadSession: loadSession,
        clearSession: clearSession,
        showMessage: showMessage,
        showInlineMessage: showInlineMessage
    };
})(window);
