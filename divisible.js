let count = 0;

for (let num = 1; num <= 100; num++) {
  if (num % 3 === 0 && num % 9 !== 0) {
    count++;
  }
}

console.log("Count:", count);