class rectangle{
    constructor(length,breadth){
        this.length = length;
        this.breadth = breadth;

    }

    area(){
        console.log("Area of rectangle :"+  this.length*this.breadth);

    }
}

let l = prompt("Enter length");
let b = prompt ("Enter breadth :");

const r1 = new rectangle(l,b);
r1.area();