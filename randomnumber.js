// Promises syntax
const randomnumber = new Promise((resolve,reject) => {
let rating = 3;
if(rating > 4){
    resolve("positive");
}
else{
    reject("negative");
}
console.log
})
randomnumber.then((result) => {
    console.log(result);
}).catch((result) => {
    console.log(result);
})