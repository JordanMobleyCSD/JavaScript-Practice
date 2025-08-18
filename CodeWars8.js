//Complete the solution so that it returns true if the 
// first argument(string) passed in ends with the 2nd 
// argument (also a string).
//Examples:
//solution('abc', 'bc') // returns true

function solution(str, ending) {
  return str.endsWith(ending);
}

console.log(solution("abc", "bc"))
console.log(solution("abc", "ac"))
console.log(solution("jordan", "rdan"))

//Again another version that came up with a "word" challenge so to speak 
// To me it follows the isogram a bit more, but with finding the endsWith method 
// it allows us to check for matching endings of strings 