//rest parameter
const demo = (a,b, ...c) => {
    console.log(a);
    console.log(b);
    console.log(c);
};
demo(10,20,30,40,50)
// default parameter
const addnumbers = (a=10,b) => {
    console.log(a+b);
};
addnumbers(10,mouse30)