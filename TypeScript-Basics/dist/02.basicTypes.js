"use strict";
//note: Primitive
Object.defineProperty(exports, "__esModule", { value: true });
let userName = "Yasin";
let age = 21;
let isAdmin = true;
//note:Array
let numbers = [1, 2, 3, 4];
let string = ["Yasin", "Adnan", "Adil"];
//Tuples
let person = ["Yasin", 21];
//enum : only give specific values
var Color;
(function (Color) {
    Color[Color["Red"] = 0] = "Red";
    Color[Color["Green"] = 1] = "Green";
    Color[Color["Blue"] = 2] = "Blue";
})(Color || (Color = {}));
let favoriteColor = Color.Blue;
//any : avoid when possible
let randomValue = 10;
randomValue = true;
randomValue = "Yasin";
//Unknown : better use this instead of any
let userInput;
userInput = 5;
userInput = "Hello";
//note: functions
function addNumber(a, b) {
    return a + b;
}
console.log(addNumber(1, 2));
