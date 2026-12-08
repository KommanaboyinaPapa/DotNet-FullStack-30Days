
let originalPrices = [450, 20, 45, 30, 65];

// Step 1: Add 150 to each price
let mappedPrices = originalPrices.map(function(price) {
    return price + 150;
});

console.log("Mapped Prices:", mappedPrices);

// Step 2: Filter prices between 50 and 450
let filteredPrices = mappedPrices.filter(function(price) {
    return price > 50 && price < 450;
});

console.log("Filtered Prices:", filteredPrices);

// Step 3: Calculate total
let totalPrice = filteredPrices.reduce(function(total, price) {
    return total + price;
}, 0);

console.log("Total Price:", totalPrice);
