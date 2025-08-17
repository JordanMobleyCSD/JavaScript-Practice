//You will be given a number and you will need to return 
// it as a string in Expanded Form. For example:
//12 --> "10 + 2"

function expandedForm(num) {
  let numbers = num.toString().split("");
  let output = [];

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] !== "0") {
        let zero = numbers.length - i - 1;
        output.push(numbers[i] + "0".repeat(zero));
    }
  }
  return output.join("+")
}

console.log(expandedForm(12))
console.log(expandedForm(753))