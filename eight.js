let sentence = "This program will print only words that lack the letter e";

let words = sentence.split(" ");

for (let word of words) {
    if (!word.toLowerCase().includes("e")) {
        console.log(word);
    }
}