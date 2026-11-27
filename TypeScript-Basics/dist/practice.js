"use strict";
//todo: Create a function that accepts union types (string | number)
Object.defineProperty(exports, "__esModule", { value: true });
function idProcess(id) {
    console.log("Id is:", id);
}
let user = {
    name: "Yasin",
    age: 21,
    email: "yasin123@gmail.com",
};
// console.log(user)
//todo:Create a class Person with properties & a method
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    intoduce() {
        console.log(`Hi I'm ${this.name} and ${this.age} old`);
    }
}
let person1 = new Person("Yasin", 21);
let student1 = {
    name: "Yasin",
    age: 21,
};
let student2 = {
    name: "Adil",
    age: 33,
};
function getStudents(students) {
    console.log(students);
}
let products = [
    {
        id: 1,
        name: "Laptop",
        price: 90000,
        category: "Electronics",
    },
    {
        id: 2,
        name: "Mobile",
        price: 20000,
        category: "Electronics",
    },
    {
        id: 3,
        name: "shoes",
        price: 900,
        category: "Fashion",
    },
];
function displayProducts(products) {
    products.forEach((product) => {
        console.log(product);
    });
}
displayProducts(products);
//todo: Create a generic function getValue<T>(value:T)
function getValue(value) {
    return value;
}
console.log(getValue(21));
console.log(getValue("Yasin"));
var OrderStatus;
(function (OrderStatus) {
    OrderStatus[OrderStatus["Pending"] = 0] = "Pending";
    OrderStatus[OrderStatus["shipped"] = 1] = "shipped";
    OrderStatus[OrderStatus["Delivered"] = 2] = "Delivered";
})(OrderStatus || (OrderStatus = {}));
let status = OrderStatus.Delivered;
console.log(status); //0
function checkOrderStatus(status) {
    console.log(OrderStatus[status]);
}
checkOrderStatus(OrderStatus.shipped);
checkOrderStatus(OrderStatus.Pending);
//todo: Create a class using private, public, protected
class Adult {
    constructor() {
        this.name = "Yasin";
        this.age = 21;
        this.city = "Malappuram";
    }
    display() {
        console.log(this.name);
        console.log(this.age);
        console.log(this.city);
    }
}
class Child extends Adult {
    showCity() {
        console.log(this.city);
    }
}
let person = new Adult();
console.log(person.name);
// console.log(person.age)
// console.log(person.city)
person.display();
let city = new Child();
console.log(city);
