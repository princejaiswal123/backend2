const isPrime = require('./isPrime')
const numbers = [2, 10, 17, 21, 29, 1, -5, 3.14, "hello"];

         numbers.forEach(num => {
    if (typeof num !== 'number' || !Number.isInteger(num)) {
          console.log(`${num} is not a valid input.`);
    } else if (isPrime(num)) {
        console.log(`${num} is a prime number.`)
        } else {
        console.log(`${num} is not a prime number.`)
    }
})