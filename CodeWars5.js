//Complete the function that accepts a string parameter, and reverses 
// each word in the string. All spaces in the string should be retained.

function reverseWords(str) {
return str.split("").reverse().join("").split(" ").reverse().join(" ");
}

//This one to me stood out as a more detailed palindrome concecpt except 
// focussing more on the functional than the outcome 
// Am I splitting and joining the string corerectly and how do I make sure to account for the spaces 