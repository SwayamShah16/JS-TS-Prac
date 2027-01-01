class Emp{
    name = "Swayam";
    id = 1
    salary = 80000

    displayInfo(){
        console.log(this.name);
        console.log(this.id);
        console.log(this.salary);
    }
}

const emp = new Emp();
emp.displayInfo();
