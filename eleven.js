let items = [10, "apple", 25, "banana", 5, "orange", 40];

let sum = 0;
let stringCount = 0;

for (let item of items) {
    if (typeof item === "number") {
        sum += item;
    } else if (typeof item === "string") {
        stringCount++;
    }
}

console.log("Sum of numbers:", sum);
console.log("Count of strings:", stringCount);