let tempsC = [10, 25, 30, 40, 50];

for (let c of tempsC) {
    let f = (c * 9/5) + 32;

    if (f > 100) {
        console.log(c + "°C = " + f + "°F ⚠️ Warning: Temperature exceeds 100°F");
    } else {
        console.log(c + "°C = " + f + "°F");
    }
}