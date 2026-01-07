// with closure
const counterresult = (() => {
    let counter = 0; // private scope
    return () => {
        counter += 1;
        return counter;
    };
})(); // IIFE(Immediately Invoked Function Expression)
console.log(counterresult());
console.log(counterresult());
console.log(counterresult());
console.log(counterresult());
console.log(counterresult());