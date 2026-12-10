# User Management Dashboard

## Objective

Practice building a responsive JavaScript dashboard that fetches user data from DummyJSON and lets users browse, search, filter, sort and inspect the results.

## Technologies

- HTML
- CSS
- Vanilla JavaScript
- Fetch API
- DummyJSON Users API: <https://dummyjson.com/users>

## Features

- Loads all available sample users from DummyJSON.
- Displays user ID, image, name, age, gender, email, phone, address, company and department.
- Searches by first name, last name or email.
- Filters by gender, age range and company department.
- Sorts by name or age in ascending and descending order.
- Paginates results with 10 users per page and previous/next controls.
- Shows the current page, total pages and matching result count.
- Displays total users, male/female counts and unique departments.
- Opens a user-details dialog and can refresh the remote data.
- Provides loading, API error and no-results messages.
- Offers a Reset filters button.

## Run the project

Open `index.html` in a browser with an internet connection, or serve the workspace from its root:

```powershell
Set-Location C:\Users\megha\OneDrive\Desktop\HTML-Tasks
python -m http.server 8080
```

Then open:

`http://localhost:8080/JavaScript/Advanced/Fetch-API/User-Management/`

## JavaScript concepts practiced

- `async`/`await` and `try`/`catch`/`finally`
- Fetching JSON and checking HTTP response status
- DOM selection, element creation and `textContent`
- Event listeners and event delegation
- Arrays, filtering, sorting, slicing and `Set`
- Search, filtering, pagination and derived summary values
- Accessible status/error messages and native dialog behavior
