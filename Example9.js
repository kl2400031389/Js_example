// factorial.js

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter a number: ", (n) => {
  const num = parseInt(n);

  if (isNaN(num) || num < 0) {
    console.log("Please enter a valid non-negative number.");
  } else {
    let fact = 1;
    for (let i = 1; i <= num; i++) {
      fact *= i;
    }
    console.log(`Factorial of ${num} is ${fact}`);
  }

  rl.close();
});
