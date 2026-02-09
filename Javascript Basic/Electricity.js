
function getInput(){
    let e = document.getElementById("e").value;


let bill = 0;

if(e<=100){
    bill = e*5;
}
else if(e<=200){
    bill = (100*5)+(e-100)*7;
}
else {
    bill = (100 * 5) + (100 * 7) + (e - 200) * 9;
}

document.write("Total Electricity Bill : "+bill)
}


// Output on console

// let e = parseInt(prompt("Enter the unit of electricity"));
// let bill = 0;

// if(e<=100){
//     bill = e*1;
// }
// else if(e<=200){
//     bill = (100*1)+(e-100)*2;
// }
// else {
//     bill = (100 * 1) + (100 * 2) + (e - 200) * 3;
// }

// document.write("Total Electricity Bill : "+bill)