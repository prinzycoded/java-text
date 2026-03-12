let prices = [25, 60, 55, 80, 20, 100];

for (let price of prices) {
    if (price > 50) {
        price = price * 0.85; // apply 15% discount
    }
    console.log(price);
}