class Student{
    id:number;
    name:string;

    constructor(id:number,name:string){
        this.id = id;
        this.name = name;
    }
}

class School{
    totalStudents:any =0;
    Studentlist:Student[] = [];

    addStudent(student:Student){
        this.Studentlist.push(student);
        this.totalStudents++;
    }

    countStudent():void{
        this.totalStudents;
    }
}

const s = new Student(1,"Swayam")
const s1=new Student(2,"Ayush")

const sc = new School();

sc.addStudent(s)
sc.addStudent(s1)

console.log(sc.Studentlist);
console.log(sc.totalStudents);

