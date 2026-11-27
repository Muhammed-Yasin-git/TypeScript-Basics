//note: Primitive

let userName: string = "Yasin";
let age: number = 21;
let isAdmin: boolean = true;

//note:Array

let numbers: number[] = [1, 2, 3, 4];
let string: string[] = ["Yasin", "Adnan", "Adil"];

//Tuples
let person: [string, number] = ["Yasin", 21];

//enum : only give specific values

enum Color {
  Red,
  Green,
  Blue,
}

let favoriteColor: Color = Color.Blue;

//any : avoid when possible
let randomValue: any = 10;
randomValue = true;
randomValue = "Yasin";

//Unknown : better use this instead of any

let userInput: unknown;
userInput = 5;
userInput = "Hello";

//note: functions

function addNumber(a: number, b: number): number {
  return a + b;
}
console.log(addNumber(1,2))