// Generate a random number between min and max

function generateRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Example usage
let randomNum = generateRandomNumber(1, 100);
console.log("Random Number:", randomNum);
