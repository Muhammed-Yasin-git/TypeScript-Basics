//todo: Create a function that accepts union types (string | number)

function idProcess(id: string | number) {
  console.log("Id is:", id);
}

// idProcess(12);

//todo: Define a type alias for a User object

type User = {
  name: string;
  age: number;
  email: string;
};

let user: User = {
  name: "Yasin",
  age: 21,
  email: "yasin123@gmail.com",
};

// console.log(user)

//todo:Create a class Person with properties & a method

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  intoduce() {
    console.log(`Hi I'm ${this.name} and ${this.age} old`);
  }
}

let person1 = new Person("Yasin", 21);
// console.log(person1)

//todo:Create a function returning array of objects (students)

type Student = {
  name: string;
  age: number;
};

let student1 = {
  name: "Yasin",
  age: 21,
};

let student2 = {
  name: "Adil",
  age: 33,
};

function getStudents(students: Student[]) {
  console.log(students);
}

// getStudents([student1, student2]);

//todo: Create an interface Product and display product list

interface Products {
  id: number;
  name: string;
  price: number;
  category: string;
}

let products: Products[] = [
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


function displayProducts(products: Products[]){
    products.forEach((product)=>{
        console.log(product)
    })
}

displayProducts(products)

//todo: Create a generic function getValue<T>(value:T)

function getValue<T>(value: T): T{
  return value  
}

console.log(getValue<number>(21))
console.log(getValue<string>("Yasin"))

enum OrderStatus {
  Pending,
  shipped,
  Delivered
}

let status : OrderStatus = OrderStatus.Delivered

console.log(status)//0

function checkOrderStatus(status: OrderStatus){
  console.log(OrderStatus[status])
}

checkOrderStatus(OrderStatus.shipped)
checkOrderStatus(OrderStatus.Pending)


//todo: Create a class using private, public, protected

class Adult {
  public name = "Yasin";
  private age = 21;
  protected city = "Malappuram"

  display(){
    console.log(this.name)
    console.log(this.age)
    console.log(this.city)
  }
} 


class Child extends Adult {
  showCity(){
    console.log(this.city)
  }
}

let person = new Adult()
console.log(person.name)
// console.log(person.age)
// console.log(person.city)

person.display()

let city = new Child()
console.log(city)
