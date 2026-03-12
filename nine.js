let numbers = [12, 45, 7, 89, 34, 89, 23];

let largest = -Infinity;
let secondLargest = -Infinity;

for (let num of numbers) {
    if (num > largest) {
        secondLargest = largest;
        largest = num;
    } 
    else if (num > secondLargest && num !== largest) {
        secondLargest = num;
    }
}

console.log("Second largest number:", secondLargest);