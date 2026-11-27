//String literals
let direction : "north" | "south" | "east" | "west"
direction = "north"


//Numeric literals

let diceRoll : 1|2|3|4|5|6
diceRoll = 2;

//Combining with other types

type SuccessResponse = {
    status : "success";
    data : any;

}

type ErrorResponse = {
    status : "error";
    message : string
};

type ApiResponse = SuccessResponse | ErrorResponse;

