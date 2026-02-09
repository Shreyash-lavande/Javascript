class Student{
    constructor(name,age){
        this.name = name;
        this.age = age;
    }

    display(){
        console.log("Name : "+this.name);
        console.log("Age : "+this.age);
    }

}

let name = prompt("Enter the name : ");
let age = Number(prompt("Enter the age"));

const S1 = new Student("Shreyash",22);
S1.display();