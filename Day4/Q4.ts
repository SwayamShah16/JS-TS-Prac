abstract class Person{
    abstract displayInfo():void;
    abstract getRole():string;
}

class Student extends Person{
    id:number;
    name:string;

    constructor(id:number,name:string){
        super()
        this.id = id;
        this.name = name;
    }
    displayInfo(): void {
        console.log(this.id+" "+this.name);
    }

    getRole(): string {
        return "Student";
    }
}

class Teacher extends Person{
    id:number;
    name:string;

    constructor(id:number,name:string){
        super()
        this.id = id;
        this.name = name;
    }
    displayInfo(): void {
        console.log(this.id+" "+this.name);
    }

    getRole(): string {
        return "Teacher";
    }
}

const s1 = new Student(1,"Vinayak")
const s2 = new Student(2,"Mandip")

const t1 = new Teacher(1,"Manjula")
const t2 = new Teacher(2,"Namrata")

console.log(t1.displayInfo());
// console.log(s1.getRole());

