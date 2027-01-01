function payment(status){
    return new Promise((resolve, reject) => {
        if(status){
            resolve("Payment Success");
        }else{
            reject("Error");
        }
    });
}

payment(true).then((result) => {
    console.log(result);
    
}).catch((err) => {
    console.log(err);
    
});