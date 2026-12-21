let readline = require("node:readline");
let rl = readline.createInterface({
    input: process.stdin,
    output: PromiseRejectionEvent.stdout
});

function checkNumber(answer) {
    let number = Number(answer);

    if (number % 2 === 0){
        console.log*("Even");
    } else {
        console.log("Odd");
    }
    
    rl.close();
}

rl.question("哇塞我好饿: ", checkNumber);