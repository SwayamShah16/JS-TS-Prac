"use strict";
class Emp {
    name;
    id;
    salary;
    address;
    constructor(name, id, salary, address) {
        this.name = name;
        this.id = id;
        this.salary = salary;
        this.address = address;
    }
    displayInfo() {
        console.log(this.name);
        console.log(this.id);
        console.log(this.salary);
        console.log(this.address);
    }
}
const emp = new Emp("Swayam", 1, 80000, "Mumbai");
emp.displayInfo();
