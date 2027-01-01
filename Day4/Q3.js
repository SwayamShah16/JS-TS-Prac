"use strict";
class Course {
    id;
    name;
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
}
class Dept {
    totalCourses = 0;
    Courselist = [];
    addCourse(course) {
        this.Courselist.push(course);
        this.totalCourses++;
    }
    countCourse() {
        this.totalCourses;
    }
}
const c = new Course(1, "CS");
const c2 = new Course(2, "IT");
const d = new Dept();
d.addCourse(c);
d.addCourse(c2);
console.log(d.Courselist);
console.log(d.totalCourses);
