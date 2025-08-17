//Welcome. In this kata you are required to, given a string, replace every letter with its 
// position in the alphabet.
// If anything in the text isn't a letter, ignore it and don't return it.
// "a" = 1, "b" = 2, etc.

function alphabetPosition(text) {
    console.log([...text.replace(/[^a-z]/gi,"").toLowerCase()].map(l => l.charCodeAt() - 96).join(" "))
}

console.log(alphabetPosition("Latori gave us eight, count them eight challenges!"))
console.log("Latori gave us eight, count them eight challenges!")