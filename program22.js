const readline = require("readline"); //const a concept of readline
const rl = readline.createInterface({ //const the rl to the readline,simplify the whole word to "rl"
  input: process.stdin,
  output: process.stdout
}); 
// give "rl" question about the old compare the given age to 13 output to different result.
  rl.question("How old are you? ", (answer) => {
  const age = Number(answer);
   if (age >= 13) {
    console.log("You can enter the movie night."); // the reasult is yes
  } else {
    console.log("Sorry, you cannot enter yet."); // the result is no 
  }
   rl.close(); // close the process