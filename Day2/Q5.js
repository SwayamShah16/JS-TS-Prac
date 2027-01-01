const arr=[1,2,3]
function max(){
    return Math.max(...arr)
}
console.log(max());

function add(a,b=10){
    console.log(a+b);
}

add(5)
