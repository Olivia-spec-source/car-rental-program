const readline = require ("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
const vehicles = [
    {name:"Small Car", price:45},
    {name:"Sedan", price:60},
    {name:"SUV", price:85},
    {name:"Luxury Car", price:120},
    {name:"Van", price:100}
];
const services = [
    {name:"GPS Navigation", price:10},
    {name:"Child Seat", price:8},
    {name:"Insurance", price:15}
];
const quantities = [];
const selected = [];
let days = 0;
const ask = question => new Promise(resolve => {
    rl.question(question, answer => resolve(answer.trim()));
});
const askNumber = async (question, min) => {
    while (true) {
        const value = Number(await ask(question));
        if (Number.isInteger(value) && value >= min)
    return value;
console.log("Invalid input. Please enter a valid number.");
    }
};
const askYesNo = async name => {
    while (true) {
        const answer = await ask(`Do you want ${name}? (1=yes, 0=No):`);
        if (answer === "1") return 1;
        if (answer === "0") return 0;
        console.log("Invalid input. Please enter 1 or 0.");
    }
};
const vehicleCost = () => vehicles.reduce(
    (sum, vehicle, i) => sum + quantities[i] * vehicle.price * days, 0
);
const serviceCost = () => services.reduce(
    (sum, service, i) => sum + (selected[i] === 1 ? service.price:0), 0
);
const askPayment = async finalAmount => {
    while (true) {
        const payment = Number(await ask("Enter the payment amount: "));
        if (payment >= 0 && payment >= finalAmount)
            return payment;
        console.log("Invalid or insufficient payment.");
    }
};
const printReceipt = (cost, extra, discount, final, payment, change) => {
    console.log("\n================ CITYDRIVE RECEIPT ================");
    vehicles.forEach((vehicle, i) => {
        if (quantities[i] > 0) {
            const subtotal = quantities[i] * vehicle.price * days;
             console.log(
        `${vehicle.name}: ${quantities[i]} * $${vehicle.price} * ${days} = $${subtotal.toFixed(2)}`
      );
    }
  });

  console.log("=================================================");
  console.log("          CityDrive Rental Receipt.              ");
  console.log("=================================================");
  console.log(`Vehicle cost: $${cost.toFixed(2)}`);
  console.log(`Service cost: $${extra.toFixed(2)}`);
  console.log(`Discount: $${discount.toFixed(2)}`);
  console.log(`Final amount: $${final.toFixed(2)}`);
  console.log(`Payment: $${payment.toFixed(2)}`);
  console.log(`Change: $${change.toFixed(2)}`);
  console.log("=================================================");
};
const main = async () => {
    console.log("Welcome to CityDrive Car Rental!");
    for (const vehicle of vehicles) {
        quantities.push(await askNumber(`How many ${vehicle.name}s?`, 0)
    );
    }

days = await askNumber("How many days dou you want rent?", 1);
for (const service of services) {
    selected.push(await askYesNo(service.name));
}
 const cost = vehicleCost();
  const extra = serviceCost();
  const total = cost + extra;
  const discount = cost >= 300 ? 30 : 0;
  const final = total - discount;
   console.log(`Final amount: $${final.toFixed(2)}`); 
  const payment = await askPayment(final);
  const change = payment - final;
  printReceipt(cost, extra, discount, final, payment, change);
  rl.close();
};
  main().catch(error => {
  console.error("An error occurred:", error);
  rl.close();
});