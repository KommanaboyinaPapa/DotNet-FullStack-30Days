
fetch("https://dummyjson.com/products")
.then((response) => {

    return response.json();

})
.then((data) => {

    let result = "";

    data.products.forEach((product) => {

        result += `
            <div>

                <img src="${product.thumbnail}"
                     width="200"
                     height="150">

                <h2>${product.title}</h2>

                <p>Description: ${product.description}</p>

                <p>Rating: ${product.rating} ⭐</p>

                <p>Discount: ${product.discountPercentage}%</p>

                <p>Price: $${product.price}</p>

                <p>Category: ${product.category}</p>

                <p>Brand: ${product.brand || "Not available"}</p>

                <hr>

            </div>
        `;

    });

    document.getElementById("output").innerHTML = result;

})
.catch((error) => {

    console.log("Error:", error);

});
