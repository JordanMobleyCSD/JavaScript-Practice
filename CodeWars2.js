//Welcome. In this kata you are required to, given a string, replace every letter with its 
// position in the alphabet.
// If anything in the text isn't a letter, ignore it and don't return it.
// "a" = 1, "b" = 2, etc.

function alphabetPosition(text) {
    console.log([...text.replace(/[^a-z]/gi,"").toLowerCase()].map(l => l.charCodeAt() - 96).join(" "))
}

console.log(alphabetPosition("Latori gave us eight, count them eight challenges!"))
console.log("Latori gave us eight, count them eight challenges!")

//This one I wanted to test using a method I hadn't before, recently I learned about using .map so that first came to mind 
// knowing that it allows me to copy the data of a array, I knew I would need to replace or reassign the values 
// which led me to .replace regexand learning about ASCII 