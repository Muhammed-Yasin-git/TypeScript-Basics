//Type Assertion
let someValue: unknown = "Yasin";
let strLength: number = (someValue as string).length
//OR
let str2: number = (<string>someValue).length

//Type Guards

function processValue(value: string | number){
    if(typeof value === "string"){
        console.log(value.toUpperCase())
    }else{
        console.log(value.toFixed(2))
    }
}

//instance of type guard

class Cry {
    cry(){
        console.log("crying")
    }
}

class Laugh {
    laugh(){
        console.log("laugh")
    }
}

function baby(emotion: Cry | Laugh){
    if( emotion instanceof Cry){
        emotion.cry()
    }else{
        emotion.laugh()
    }
}

