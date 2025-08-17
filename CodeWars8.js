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

