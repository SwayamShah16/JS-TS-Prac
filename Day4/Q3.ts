class Course{
    id:number;
    name:string;

    constructor(id:number,name:string){
        this.id = id;
        this.name = name;
    }
}

class Dept{
    totalCourses:any =0;
    Courselist:Course[] = [];

    addCourse(course:Course){
        this.Courselist.push(course);
        this.totalCourses++;
    }

    countCourse():void{
        this.totalCourses;
    }
}

const c = new Course(1,"CS")
const c2 = new Course(2,"IT")

const d = new Dept();

d.addCourse(c)
d.addCourse(c2)

console.log(d.Courselist);
console.log(d.totalCourses);



