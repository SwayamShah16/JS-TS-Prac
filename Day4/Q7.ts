interface Manage{
    addStudent(student:Stud):void;
    removeStudent():void;
}

abstract class Institute{
    abstract getInstituteType():String;
}

class Stud{
    id:number;
    name:string;

    constructor(id:number,name:string){
        this.id = id;
        this.name = name;
    }
}

class Sch extends Institute implements Manage{
    totStud:any=0;
    stuList:Stud[] = []
    getInstituteType(): String {
        return "School"
    }

    addStudent(student: Stud): void {
        this.stuList.push(student)
        this.totStud++
    }

    removeStudent(): void {
        this.stuList.pop()
        this.totStud--;
    }
}

const s = new Stud(1,"Swayam");

const sc = new Sch();
sc.addStudent(s)

console.log(sc.getInstituteType());
console.log(sc.stuList);

