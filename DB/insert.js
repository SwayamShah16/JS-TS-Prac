
const mysql = require('mysql')

const db = mysql.createConnection(
    host="localhost",
    user="root",
    password="Swayam@160905",
    database="db"
)

function dbConnect(){
    db.connect((err)=>{
        if (err) {
            console.log(err);
            
        } else {
            console.log("Connected");
            
        }
    })
}
dbConnect()


let name;
let salary;
const info = {name,salary}

function insert(info){
    db.query("insert into db set ? ",info,(err)=>{
        if (err) {
            console.log(err);
            
        } else {
            console.log("data inserted");
            
        }
    })
}

insert({name:"Swayam",salary:800000})