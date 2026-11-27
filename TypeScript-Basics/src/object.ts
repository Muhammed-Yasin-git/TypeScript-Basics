//normal object

let user: { name: string, age: number } = {
    name: "Yasin",
    age : 21,
}

//note: Object Interface

interface User {
    name : string,
    age : number,
    email?: string, //optional property
    readonly id : number; //read-only property cannot be changed
}

let user2: User = {
    name : "Adil",
    age : 19,
    id : 1
    //here even if we dont add email it will not show error because its optional
}

//note: Interfaces with methods

interface Product {
    name : string,
    price : number,
    getDiscount(percent: number): number,
}

let laptop: Product = {
    name  : "Lenovo Legion 5",
    price : 2000,
    getDiscount(percent: number): number {
       let discount = this.price * (percent / 100)  //here we actually dont need to give type for discount because type inference is happened
       return this.price - discount
    },
}

console.log(laptop.getDiscount(10))