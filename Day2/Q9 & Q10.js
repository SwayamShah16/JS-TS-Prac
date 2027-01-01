class InvalidAge extends Error{
    constructor(message){
        super(message);
        this.name = "InvalidAge"
    }
}

function valid(age){
    if(age<18){
        try {
            throw new InvalidAge("Age is not valid");
            
        } catch (error) {
            console.log(error.name+":"+error.message);
            
        }
    }else{
        console.log("Valid Age");
    }
}

valid(10)