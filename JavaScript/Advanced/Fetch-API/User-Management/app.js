const API_URL = "https://dummyjson.com/users?limit=0";
const USERS_PER_PAGE = 10;

const state = {
    users: [],
    currentPage: 1,
    isLoading: false,
    hasLoaded: false
};

const elements = {
    loadingIndicator: document.getElementById("loading-indicator"),
    errorMessage: document.getElementById("error-message"),
    refreshButton: document.getElementById("refresh-button"),
    totalUsers: document.getElementById("total-users"),
    maleUsers: document.getElementById("male-users"),
    femaleUsers: document.getElementById("female-users"),
    departmentCount: document.getElementById("department-count"),
    searchInput: document.getElementById("search-input"),
    genderFilter: document.getElementById("gender-filter"),
    ageFilter: document.getElementById("age-filter"),
    departmentFilter: document.getElementById("department-filter"),
    sortSelect: document.getElementById("sort-select"),
    resetButton: document.getElementById("reset-button"),
    resultsSummary: document.getElementById("results-summary"),
    pageInfo: document.getElementById("page-info"),
    tableBody: document.getElementById("users-table-body"),
    previousPageButton: document.getElementById("previous-page"),
    nextPageButton: document.getElementById("next-page"),
    userDialog: document.getElementById("user-dialog"),
    closeDialogButton: document.getElementById("close-dialog"),
    userDetails: document.getElementById("user-details")
};

function getFullName(user) {
    return `${user.firstName} ${user.lastName}`;
}

function getAddress(user) {
    const addressParts = [
        user.address?.address,
        user.address?.city,
        user.address?.state
    ].filter(Boolean);

    return addressParts.length > 0 ? addressParts.join(", ") : "Not available";
}

function getDepartmentNames(users) {
    const departments = users
        .map((user) => user.company?.department)
        .filter(Boolean);

    return [...new Set(departments)].sort((first, second) =>
        first.localeCompare(second)
    );
}

function updateSummary() {
    const maleCount = state.users.filter((user) => user.gender === "male").length;
    const femaleCount = state.users.filter((user) => user.gender === "female").length;

    elements.totalUsers.textContent = String(state.users.length);
    elements.maleUsers.textContent = String(maleCount);
    elements.femaleUsers.textContent = String(femaleCount);
    elements.departmentCount.textContent = String(getDepartmentNames(state.users).length);
}

function updateDepartmentOptions() {
    const selectedDepartment = elements.departmentFilter.value;
    const departments = getDepartmentNames(state.users);
    const defaultOption = document.createElement("option");

    defaultOption.value = "";
    defaultOption.textContent = "All departments";
    elements.departmentFilter.replaceChildren(defaultOption);

    departments.forEach((department) => {
        const option = document.createElement("option");
        option.value = department;
        option.textContent = department;
        elements.departmentFilter.append(option);
    });

    elements.departmentFilter.value = departments.includes(selectedDepartment)
        ? selectedDepartment
        : "";
}

function matchesAgeRange(user, ageRange) {
    if (ageRange === "under-30") {
        return user.age < 30;
    }
    if (ageRange === "30-39") {
        return user.age >= 30 && user.age <= 39;
    }
    if (ageRange === "40-plus") {
        return user.age >= 40;
    }

    return true;
}

function getFilteredUsers() {
    const searchTerm = elements.searchInput.value.trim().toLocaleLowerCase();
    const selectedGender = elements.genderFilter.value;
    const selectedAgeRange = elements.ageFilter.value;
    const selectedDepartment = elements.departmentFilter.value;
    const sortOrder = elements.sortSelect.value;
    const nameCollator = new Intl.Collator(undefined, { sensitivity: "base" });

    // Filter and sort the full list before pagination so page counts stay accurate.
    const filteredUsers = state.users.filter((user) => {
        const searchableText = [
            user.firstName,
            user.lastName,
            user.email
        ].join(" ").toLocaleLowerCase();

        const matchesSearch = searchableText.includes(searchTerm);
        const matchesGender = !selectedGender || user.gender === selectedGender;
        const matchesAge = matchesAgeRange(user, selectedAgeRange);
        const matchesDepartment =
            !selectedDepartment || user.company?.department === selectedDepartment;

        return matchesSearch && matchesGender && matchesAge && matchesDepartment;
    });

    filteredUsers.sort((first, second) => {
        if (sortOrder === "age-asc") {
            return first.age - second.age || first.id - second.id;
        }
        if (sortOrder === "age-desc") {
            return second.age - first.age || first.id - second.id;
        }

        const firstName = getFullName(first);
        const secondName = getFullName(second);
        const nameComparison = nameCollator.compare(firstName, secondName);

        return sortOrder === "name-desc" ? -nameComparison : nameComparison;
    });

    return filteredUsers;
}

function createTableCell(text, className) {
    const cell = document.createElement("td");
    cell.textContent = text;

    if (className) {
        cell.className = className;
    }

    return cell;
}

function createUserCell(user) {
    const cell = document.createElement("td");
    const identity = document.createElement("div");
    const avatar = document.createElement("span");
    const initials = document.createElement("span");
    const image = document.createElement("img");
    const nameContainer = document.createElement("span");
    const name = document.createElement("span");
    const userId = document.createElement("span");

    identity.className = "user-identity";
    avatar.className = "avatar";
    initials.textContent = `${user.firstName[0] || ""}${user.lastName[0] || ""}`;
    image.src = user.image;
    image.alt = `Profile of ${getFullName(user)}`;
    image.loading = "lazy";
    image.addEventListener("load", () => {
        initials.hidden = true;
    }, { once: true });
    image.addEventListener("error", () => {
        image.hidden = true;
    }, { once: true });

    nameContainer.className = "user-name-container";
    name.className = "user-name";
    name.textContent = getFullName(user);
    userId.className = "user-id";
    userId.textContent = `ID: ${user.id}`;

    avatar.append(initials, image);
    nameContainer.append(name, userId);
    identity.append(avatar, nameContainer);
    cell.append(identity);

    return cell;
}

function createCompanyCell(user) {
    const cell = document.createElement("td");
    const companyName = document.createElement("span");
    const department = document.createElement("span");

    companyName.textContent = user.company?.name || "Not available";
    department.className = "secondary-text";
    department.textContent = user.company?.department || "Department unavailable";
    cell.append(companyName, department);

    return cell;
}

function createUserRow(user) {
    const row = document.createElement("tr");
    const detailsCell = document.createElement("td");
    const detailsButton = document.createElement("button");

    row.append(
        createUserCell(user),
        createTableCell(String(user.age)),
        createTableCell(user.gender),
        createTableCell(user.email, "email-cell"),
        createTableCell(user.phone),
        createTableCell(getAddress(user)),
        createCompanyCell(user)
    );

    detailsButton.className = "button button-secondary";
    detailsButton.type = "button";
    detailsButton.dataset.userId = String(user.id);
    detailsButton.textContent = "View details";
    detailsCell.append(detailsButton);
    row.append(detailsCell);

    return row;
}

function showEmptyMessage(message) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.className = "empty-cell";
    cell.colSpan = 8;
    cell.textContent = message;
    row.append(cell);
    elements.tableBody.replaceChildren(row);
}

function renderUsers() {
    const filteredUsers = getFilteredUsers();
    const totalUsers = filteredUsers.length;
    const totalPages = Math.ceil(totalUsers / USERS_PER_PAGE);

    if (totalPages > 0 && state.currentPage > totalPages) {
        state.currentPage = totalPages;
    }

    const currentPageLabel = totalPages === 0 ? 0 : state.currentPage;
    const firstItemIndex = totalUsers === 0
        ? 0
        : (state.currentPage - 1) * USERS_PER_PAGE;
    const pageUsers = filteredUsers.slice(
        firstItemIndex,
        firstItemIndex + USERS_PER_PAGE
    );

    elements.resultsSummary.textContent = totalUsers === 0
        ? "Showing 0 users"
        : `Showing ${firstItemIndex + 1}–${firstItemIndex + pageUsers.length} of ${totalUsers} users`;
    elements.pageInfo.textContent = `Page ${currentPageLabel} of ${totalPages}`;
    elements.previousPageButton.disabled = state.isLoading || state.currentPage <= 1;
    elements.nextPageButton.disabled =
        state.isLoading || totalPages === 0 || state.currentPage >= totalPages;

    if (pageUsers.length === 0) {
        if (!state.hasLoaded && state.isLoading) {
            showEmptyMessage("Loading users...");
        } else if (state.hasLoaded && state.users.length === 0) {
            showEmptyMessage("User data is not available. Try refreshing the list.");
        } else {
            showEmptyMessage("No users match your search or filters.");
        }
        return;
    }

    elements.tableBody.replaceChildren(
        ...pageUsers.map((user) => createUserRow(user))
    );
}

function createDetailPair(label, value) {
    const term = document.createElement("dt");
    const description = document.createElement("dd");

    term.textContent = label;
    description.textContent = value || "Not available";

    return [term, description];
}

function openUserDetails(user) {
    const companyName = user.company?.name || "Not available";
    const department = user.company?.department || "Not available";
    const details = [
        ["User ID", String(user.id)],
        ["Name", getFullName(user)],
        ["Age", String(user.age)],
        ["Gender", user.gender],
        ["Email", user.email],
        ["Phone", user.phone],
        ["Address", getAddress(user)],
        ["Company", companyName],
        ["Department", department]
    ];

    elements.userDetails.replaceChildren();
    details.forEach(([label, value]) => {
        elements.userDetails.append(...createDetailPair(label, value));
    });

    elements.userDialog.showModal();
}

function resetToFirstPage() {
    state.currentPage = 1;
    renderUsers();
}

async function loadUsers() {
    if (state.isLoading) {
        return;
    }

    state.isLoading = true;
    elements.loadingIndicator.hidden = false;
    elements.errorMessage.hidden = true;
    elements.errorMessage.textContent = "";
    elements.refreshButton.disabled = true;
    renderUsers();

    try {
        const response = await fetch(API_URL);
        // Fetch resolves for HTTP errors too, so check the status before reading JSON.
        if (!response.ok) {
            throw new Error(`The server responded with status ${response.status}.`);
        }

        const data = await response.json();
        if (!Array.isArray(data.users)) {
            throw new Error("The API response did not contain a users list.");
        }

        state.users = data.users;
        state.hasLoaded = true;
        state.currentPage = 1;
        updateDepartmentOptions();
        updateSummary();
    } catch (error) {
        const reason = error instanceof Error
            ? error.message
            : "An unexpected error occurred.";
        elements.errorMessage.textContent =
            `Could not load users. ${reason} Check your connection and try again.`;
        elements.errorMessage.hidden = false;
        state.hasLoaded = true;
        console.error("User dashboard request failed:", error);
    } finally {
        state.isLoading = false;
        elements.loadingIndicator.hidden = true;
        elements.refreshButton.disabled = false;
        renderUsers();
    }
}

elements.searchInput.addEventListener("input", resetToFirstPage);
elements.genderFilter.addEventListener("change", resetToFirstPage);
elements.ageFilter.addEventListener("change", resetToFirstPage);
elements.departmentFilter.addEventListener("change", resetToFirstPage);
elements.sortSelect.addEventListener("change", resetToFirstPage);

elements.resetButton.addEventListener("click", () => {
    elements.searchInput.value = "";
    elements.genderFilter.value = "";
    elements.ageFilter.value = "";
    elements.departmentFilter.value = "";
    elements.sortSelect.value = "name-asc";
    resetToFirstPage();
});

elements.refreshButton.addEventListener("click", loadUsers);
elements.previousPageButton.addEventListener("click", () => {
    if (state.currentPage > 1) {
        state.currentPage -= 1;
        renderUsers();
    }
});
elements.nextPageButton.addEventListener("click", () => {
    const totalPages = Math.ceil(getFilteredUsers().length / USERS_PER_PAGE);
    if (state.currentPage < totalPages) {
        state.currentPage += 1;
        renderUsers();
    }
});

// Delegate clicks because the table rows are rebuilt whenever filters change.
elements.tableBody.addEventListener("click", (event) => {
    const detailsButton = event.target.closest("button[data-user-id]");
    if (!detailsButton) {
        return;
    }

    const selectedUser = state.users.find(
        (user) => user.id === Number(detailsButton.dataset.userId)
    );

    if (selectedUser) {
        openUserDetails(selectedUser);
    }
});

elements.closeDialogButton.addEventListener("click", () => {
    elements.userDialog.close();
});

elements.userDialog.addEventListener("click", (event) => {
    if (event.target === elements.userDialog) {
        elements.userDialog.close();
    }
});

loadUsers();
