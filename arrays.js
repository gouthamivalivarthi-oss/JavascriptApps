// arrays in javascript
let pnames = ["Realme","lg","samsung","vivo","oneplus"]; // literal syntax
let price = new Array(20000,30000,50000,70000,80000); // object syntax
console.log(pnames[0]);
for (let names of pnames){
    console.log(names);
}
// for each method
let names = pnames.forEach((values) => {
    console.log(values);
})

// To add
// push()
// unshift()
// splice()
pnames.push("iphone");
console.log(pnames);
pnames.unshift("oppo");
console.log(pnames);
pnames.splice(2,0,"nokia","moto");
console.log(pnames);
// replace 
pnames[2]="poco";
console.log(pnames);
// delete 
// pop(),shift(), delete operator
pnames.pop();
console.log(pnames);
pnames.shift();
console.log(pnames);
// To know length
console.log(pnames.length);
// To get portion of array values
console.log(pnames.slice(2,4));
console.log(pnames.slice(-4,-2));
// sort
console.log(pnames.sort());
// reverse
console.log(pnames.reverse());
console.log(price.sort());
console.log(price.reverse());
// array newmethods(Es6+)
//reduce()
let sum = price.reduce((total,value) =>{
    return (total+value);
})
console.log(sum);
// map
const offerprice = price.map((val)=>{
    return val-5000;
})
console.log(offerprice);
// To concat arrays
//spread operator
const pnames1 = ["iphone","nokia"];
console.log(pnames.concat(pnames1));
// spread operator
let pnames2 = [...pnames,...pnames1];
console.log(pnames2)