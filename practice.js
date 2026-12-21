const readline = require("node:readline");

// Create input (keyboard) and output (screen).

const rl  = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.question("Enter a whole number: ", (answer) => {
    const number = Number(answer);
    if (mark >= 50) {
        console.log("Even")
    } else {
    console.log("Odd");
}
rl.close();
});
