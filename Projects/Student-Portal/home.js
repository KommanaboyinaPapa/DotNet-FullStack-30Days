(function () {
    "use strict";

    const session = window.StudentAuth.loadSession();

    if (!session) {
        window.location.replace("login.html");
        return;
    }

    const welcomeHeading = document.getElementById("welcome-heading");
    const detailsList = document.getElementById("student-details");
    const logoutButton = document.getElementById("logout-button");

    welcomeHeading.textContent = "Welcome, " + session.name + "!";

    const details = [
        ["Name", session.name],
        ["Email", session.email],
        ["Joined", session.joined || "Not available"]
    ];

    detailsList.replaceChildren();

    details.forEach(function (detail) {
        const term = document.createElement("dt");
        const description = document.createElement("dd");

        term.textContent = detail[0];
        description.textContent = detail[1];
        detailsList.append(term, description);
    });

    logoutButton.addEventListener("click", function () {
        window.StudentAuth.clearSession();
        window.location.replace("login.html");
    });
})();
