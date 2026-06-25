import { add, minus, multiply, divide, modulus } from "./math.js";
const a = 8;
const b = 9;

console.log(`${a} + ${b} = ${add(a, b)}`);
console.log(`${a} - ${b} = ${minus(a, b)}`);
console.log(`${a} * ${b} = ${multiply(a, b)}`);
console.log(`${a} / ${b} = ${divide(a, b)}`);
console.log(`${a} % ${b} = ${modulus(a, b)}`);
