
const arr = [1,2,3,4,5]
const sqr = arr.map((arr)=>{
    return arr * arr;
})
console.log(sqr);

const arr1 = [1,2,3,4,5]
const odd = arr1.filter((arr1)=>{
    return arr1 % 2 != 0;
})
console.log(odd);

const arr2 = [1,2,3,4,5]
const sum = arr2.reduce((arr2,tot)=>{
    return tot = tot + arr2;
})
console.log(sum);
