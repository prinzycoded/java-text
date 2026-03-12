let names = ["wendy", "emma", "ugo", "Ola", "Uche", "elli", "Amaka"];
for (let name of names) {
    let firstLetter = name[0].toLowerCase();

    if ("aeiou".includes(firstLetter) && name.length > 3) {
        console.log(name);
    }
}