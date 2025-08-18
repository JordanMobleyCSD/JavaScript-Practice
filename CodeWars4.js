//A pangram is a sentence that contains every single letter of the 
// alphabet at least once. For example, the sentence "The quick brown 
// fox jumps over the lazy dog" is a pangram, because it uses the letters 
// A-Z at least once (case is irrelevant).
//Given a string, detect whether or not it is a pangram. Return True if 
// it is, False if not. Ignore numbers and punctuation.

function isPangram(string){
    const letters = 'abcdefghijklmnopqrstuvwxyz';
    let pangram = true;

    letters.split("").forEach(char => {
        pangram = pangram && string.toLowerCase().includes(char);
    });

    return pangram;
}



console.log(isPangram("The quick brown fox jumps over the lazy dog"))

//Again another version of a palindorme/isogram just adjusting what you're checking for 
// In this one however, we don't have a predetermined stipuluation so we would have to create the data we are checking for 
// In the others we were checking the words themsevles but this time we are checking if the words contain 
// a certain set of data 