"use strict";
//normal object
Object.defineProperty(exports, "__esModule", { value: true });
let user = {
    name: "Yasin",
    age: 21,
};
let user2 = {
    name: "Adil",
    age: 19,
    id: 1
    //here even if we dont add email it will not show error because its optional
};
let laptop = {
    name: "Lenovo Legion 5",
    price: 2000,
    getDiscount(percent) {
        let discount = this.price * (percent / 100); //here we actually dont need to give type for discount because type inference is happened
        return this.price - discount;
    },
};
console.log(laptop.getDiscount(10));
