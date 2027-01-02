"use strict";
class Stu {
    markAtt(isPresent) {
        if (isPresent) {
            return "Present";
        }
        else {
            return "Absent";
        }
    }
}
const s3 = new Stu();
console.log(s3.markAtt(true));
