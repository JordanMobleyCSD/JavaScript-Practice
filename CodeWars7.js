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

//The learn javascript came to mind first with the conversion of a number to a string method 
// from there I knew we would use push method as we were techncially creating new numbers 
// The .repeat took some looking up to find as I learned that it replaces the remaining integers with the 0 to "expand" the numbers