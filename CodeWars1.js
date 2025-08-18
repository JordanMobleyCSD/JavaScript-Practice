//Given two integers a and b, which can be positive or negative, find the sum of all the 
// integers between and including them and return it. If the two numbers are equal return a or b.
// 7 kyu
//Note: a and b are not ordered!

function getSum(a, b){
   let min = Math.min(a, b),
       max = Math.max(a, b);

    console.log(max - min + 1) == (max + min) / 2
}

console.log(getSum(1, 5))


// For this problem my initial thought was how to iterate between two numbers without a predetermined 
// array or list, like we normall do, then I came across the .Math on w3 and mdn that establihses several mathmatic methods 
// essentially creating said range 