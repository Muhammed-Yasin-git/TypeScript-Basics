"use strict";
// class Person {
//     name : string;
//     age : number;
Object.defineProperty(exports, "__esModule", { value: true });
//     constructor(name: string, age: number){
//         this.name = name;
//         this.age = age;
//     }
//     intoduce(){
//         console.log(`I am ${this.name} and ${this.age} old`)
//     }
// }
// let person1 = new Person("Messi" , 21)
// console.log(person1)
//note: Create a class using private, public, protected
class Adult {
    constructor() {
        this.name = "Yasin";
        this.age = 21;
        this.city = "Malappuram";
    }
    display() {
        console.log(this.name, "from Adult");
        console.log(this.age, "from Adult");
        console.log(this.city, "from Adult");
    }
}
class Student extends Adult {
    showCity() {
        console.log(this.city, "from Student");
    }
}
let adult = new Adult();
console.log(adult.name);
// console.log(adult.age)//will show error
// console.log(adult.city)//will show error
adult.display();
let student = new Student();
student.showCity();
