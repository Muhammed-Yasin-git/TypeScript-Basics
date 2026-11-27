//Type alias

type Point = {
  x: number;
  y: number;
};

let point: Point = { x: 10, y: 20 };

// type alias for primitives

type ID = string | number;

let userId: ID = "Yasin";
let productId: ID = 456;


//note: Type alias vs Interface

    // * Interface can be extended, type aliases cannot 
    // * Interface can be declared multiple time and will merge
    // * Interface use for object shapes
    // * type alias for unions/intersections



