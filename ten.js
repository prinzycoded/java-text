let total = 0;

for (let i = 1; i <= 50; i++) {
    total += i;

    if (total > 100) {
        total = 0;
    }

    console.log("Number:", i, "Running Total:", total);
}