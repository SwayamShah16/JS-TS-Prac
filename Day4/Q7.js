"use strict";
class Institute {
}
class Stud {
    id;
    name;
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
}
class Sch extends Institute {
    totStud = 0;
    stuList = [];
    getInstituteType() {
        return "School";
    }
    addStudent(student) {
        this.stuList.push(student);
        this.totStud++;
    }
    removeStudent() {
        this.stuList.pop();
        this.totStud--;
    }
}
const s = new Stud(1, "Swayam");
const sc = new Sch();
sc.addStudent(s);
console.log(sc.getInstituteType());
console.log(sc.stuList);
