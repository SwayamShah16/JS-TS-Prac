const orders = [
    {id:1,price:150},
    {id:2,price:150},
    {id:3,price:150},
    {id:4,price:150},
    {id:5,price:150}];

const sum = orders.reduce((orders,tot)=>{
     return tot = orders.price + tot
})

console.log(sum);
