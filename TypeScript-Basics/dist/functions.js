"use strict";
//basic function
Object.defineProperty(exports, "__esModule", { value: true });
function addNumber(a, b) {
    return a + b;
}
//Optional Parameters
function greet(name, greet) {
    if (greet) {
        return `${greet} ${name}`;
    }
    return `Hello ${name}`;
}
console.log(greet("Yasin", "Hii"));
//rest parameters
function sum(...numbers) {
    return numbers.reduce((total, curr) => total + curr, 0);
}
//Arrow Functions
const divide = (a, b) => {
    return a / b;
};
function hello(id) {
    console.log(id);
}
// hello(12)
