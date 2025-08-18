//In this kata you get the start number and the end number 
// of a region and should return the count of all numbers 
// except numbers with a 5 in it. The start and the end 
// number are both inclusive!

function dontGiveMeFive(start, end) {
    let number = 0
    for (let i = start; i <= end; i++) {
        if (!/5/.test(i)) {
            number++
        }
    }
  return number
}

console.log(dontGiveMeFive(1,20))

//So the function give us the parameters of our data set which is the start and end 
// essentially mimicking an array or list 
// We need to iterate through this data and isolate anything with a 5 in it 
// ! allows us to target a specific digit 