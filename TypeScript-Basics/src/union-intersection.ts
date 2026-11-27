//union types(OR)

type Status = "pending" | "rejected" | "approved"

function setStatus(status: Status){
    console.log(`Status set to: ${status}`)
}

setStatus("approved")

//Intersection types(AND)

interface Colorful {
    color: string;
}

interface Circle {
    radius: number;
}

type ColorfulCircle = Colorful & Circle

let myCircle: ColorfulCircle = {
    color: "red",
    radius: 2
}