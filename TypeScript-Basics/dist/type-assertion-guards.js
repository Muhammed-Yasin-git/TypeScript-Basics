"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//Type Assertion
let someValue = "Yasin";
let strLength = someValue.length;
//OR
let str2 = someValue.length;
//Type Guards
function processValue(value) {
    if (typeof value === "string") {
        console.log(value.toUpperCase());
    }
    else {
        console.log(value.toFixed(2));
    }
}
//instance of type guard
class Cry {
    cry() {
        console.log("crying");
    }
}
class Laugh {
    laugh() {
        console.log("laugh");
    }
}
function baby(emotion) {
    if (emotion instanceof Cry) {
        emotion.cry();
    }
    else {
        emotion.laugh();
    }
}
