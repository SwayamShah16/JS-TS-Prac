function demo(){
    console.log(i);
    
}

function demo1() {
    demo()
}

function demo2(){
    try {
        demo1();
    } catch (error) {
        console.log(error.name+":"+error.message);
        
    }
}

demo2()