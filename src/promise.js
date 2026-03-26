var valami = new Promise((resolve, reject) => {  //promise objektum
    let a = 300;
    if (a < 60) {
        resolve("Success");
    } else {
        reject("Failed");
    }
})

valami.then((result) => {
    console.log(result);
})
.catch((error) => {
    console.log(error);
})