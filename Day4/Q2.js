"use strict";
class Student {
    id;
    name;
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
}
class School {
    totalStudents = 0;
    Studentlist = [];
    addStudent(student) {
        this.Studentlist.push(student);
        this.totalStudents++;
    }
    countStudent() {
        this.totalStudents;
    }
}
const s = new Student(1, "Swayam");
const s1 = new Student(2, "Ayush");
const sc = new School();
sc.addStudent(s);
sc.addStudent(s1);
console.log(sc.Studentlist);
console.log(sc.totalStudents);
