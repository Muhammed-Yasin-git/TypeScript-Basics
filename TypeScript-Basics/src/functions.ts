//basic function

function addNumber(a: number, b: number): number {
  return a + b;
}

//Optional Parameters
function greet(name: string, greet?: string): string {
  if (greet) {
    return `${greet} ${name}`;
  }
  return `Hello ${name}`;
}
console.log(greet("Yasin", "Hii"));

//rest parameters
function sum(...numbers: number[]): number {
  return numbers.reduce((total, curr) => total + curr, 0);
}

//Arrow Functions
const divide = (a: number, b: number): number => {
  return a / b;
};


function hello(id: string | number){
    console.log(id)
}

// hello(12)



