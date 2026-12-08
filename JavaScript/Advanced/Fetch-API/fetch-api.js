

fetch("https://jsonplaceholder.typicode.com/users")
.then((response) => {
    return response.json();
})
.then((data) => {

    let result = "";

    data.forEach((user) => {

        result += `
            <div>
                <h2>${user.name}</h2>
                <p>ID: ${user.id}</p>
                <p>Email: ${user.email}</p>
                <hr>
            </div>
        `;

    });

    document.getElementById("output").innerHTML = result;

})
.catch((error) => {
    console.log("Error:", error);
});
