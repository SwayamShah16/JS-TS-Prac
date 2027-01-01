class Emp{
    name:String;
    id:number;
    salary:number;
    address:string;

    constructor(name:string,id:number,salary:number,address:string){
        this.name = name;
        this.id = id;
        this.salary = salary;
        this.address = address;
    }

    displayInfo():void{
        console.log(this.name);
        console.log(this.id);
        console.log(this.salary);
        console.log(this.address);
        
    }

}

const emp = new Emp("Swayam",1,80000,"Mumbai");
emp.displayInfo();