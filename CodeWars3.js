//An isogram is a word that has no repeating letters, consecutive or 
//non-consecutive. Implement a function that determines whether a string 
//that contains only letters is an isogram. Assume the empty string is an 
//isogram. Ignore letter case.

function isIsogram(str){
    console.log(str.toLowerCase().size == str.length)
    return true;
}

console.log(isIsogram("Hello"))
console.log(isIsogram("How"))

//To me this one is similar to the palindrome challenge 
//I'm going to be checking the status of a word so the best method is to clean the word first 
// then check for the stipulations after 