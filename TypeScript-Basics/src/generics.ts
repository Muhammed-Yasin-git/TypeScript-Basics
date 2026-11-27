
//note: Generics
function identity<myType>(a: myType): myType{
    return a
}

identity("Yasin")
identity<number>(123)// we can also explictly decide which type we need

//note:Generics with arrays

 function getFirstelement<T>(arr: T[]): T | undefined{
    return arr[0]
 }

 let myNum = getFirstelement([1,2,3])
 let myName = getFirstelement(["Yasin","Hello"])


 //note: Generic Interfaces

 interface KeyValuePair<K, V>{
    key: K;
    value: V;
 }

 let stringPair: KeyValuePair<string, number> = {
    key: "age",
    value : 21
 }