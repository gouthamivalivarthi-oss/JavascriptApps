const movieinfo={
    movietitle: "OG",
    heroname: "Pavan Kalyan",
    director: "Sujeeth",
};
// To get specific property
console.log(movieinfo.director);
console.log(movieinfo["heroname"]);
for(let info in movieinfo) {
    console.log(movieinfo[info]);
}
// Object.keys
Object.keys(movieinfo).forEach((key)=>{
    console.log(key);
});
// object.values
Object.values(movieinfo).forEach((values)=>{
    console.log(values);
});
// object.entries
Object.entries(movieinfo).forEach((entry)=>{
    console.log(entry[0] + " " + entry[1]);
});
// nested objects
const myObj = {
    name: "John",
    age: 30,
    cars: [
      {name:"Ford", models:["Fiesta", "Focus", "Mustang"]},
      {name:"BMW", models:["320", "X3", "X5"]},
      {name:"Fiat", models:["500", "Panda"]}
    ]
  }
console.log(myObj.cars[0].models);
