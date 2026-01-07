// ES6+ features
// how to define multi line string
// with backtick
let des = 
`Vignan's Lara Institute of Technology & Science (VLITS) is a private engineering college in Vadlamudi,
Guntur, Andhra Pradesh, established in 2007, known for its quality technical education,
strong focus on CSE, and part of the larger Vignan Group`;
console.log(des);
//backtick
let firstname = "Gouthami";
let surname = "Valivarthi";
console.log(`${firstname} $ {surname}`);
// array destructing
let pnames = ["realme","lg","vivo"];
let[brand1,brand2,brand3] = pnames;
console.log(brand1);
console.log(brand2);
console.log(brand3);
// object destructing
const movieinfo = {
    moviename : "bahubali",
    director : "rajamouli",
    heroname : "prabhas",
};
let {moviename,director,heroname} =  movieinfo;
console.log(moviename);
console.log(director)
console.log(heroname);