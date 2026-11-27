"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//note: Generics
function identity(a) {
    return a;
}
identity("Yasin");
identity(123); // we can also explictly decide which type we need
//note:Generics with arrays
function getFirstelement(arr) {
    return arr[0];
}
let myNum = getFirstelement([1, 2, 3]);
let myName = getFirstelement(["Yasin", "Hello"]);
let stringPair = {
    key: "age",
    value: 21
};
