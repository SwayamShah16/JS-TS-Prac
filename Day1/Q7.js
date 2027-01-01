const emp=[{
    name:"Swayam",
    salary:80000
},{
    name:"Vinayak",
    salary:90000
},{
    name:"Ayush",
    salary:82000
}]

const filterBySal = emp.filter((emp)=>{
    return emp.salary >85000;
})

console.log(filterBySal);
