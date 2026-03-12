let text = "formart";

let vowels = "";
let consonants = "";

for (let char of text) {
    if ("aeiou".includes(char.toLowerCase())) {
        vowels += char;
    } else {
        consonants += char;
    }
}

console.log("Vowels:", vowels);
console.log("Consonants:", consonants);