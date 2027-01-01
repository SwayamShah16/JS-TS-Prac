"use strict";
class Person {
}
class Student extends Person {
    id;
    name;
    constructor(id, name) {
        super();
        this.id = id;
        this.name = name;
    }
    displayInfo() {
        console.log(this.id + " " + this.name);
    }
    getRole() {
        return "Student";
    }
}
class Teacher extends Person {
    id;
    name;
    constructor(id, name) {
        super();
        this.id = id;
        this.name = name;
    }
    displayInfo() {
        console.log(this.id + " " + this.name);
    }
    getRole() {
        return "Teacher";
    }
}
const s1 = new Student(1, "Vinayak");
const s2 = new Student(2, "Mandip");
const t1 = new Teacher(1, "Manjula");
const t2 = new Teacher(2, "Namrata");
console.log(t1.displayInfo());
// console.log(s1.getRole());
