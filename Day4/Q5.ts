interface Attend{
    markAtt(isPresent:boolean):String;
}

class Stu implements Attend{
    markAtt(isPresent: boolean): String {
        if (isPresent) {
            return "Present"
        }
        else{
            return "Absent"
        }
    }
}

const s3 = new Stu();
console.log(s3.markAtt(true));
