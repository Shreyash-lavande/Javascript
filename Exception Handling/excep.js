// try{
//     var y = x+10;
    
// }catch(e){
//     alert("Error occured" +e.message);

// }

// var a = parseInt(prompt("Enter the first number : "));
// var b = parseInt(prompt("Enter the second number"));
// try {
//     if (b == 0) {
//         throw "Divide by zero error";
//     }
//     var c = a / b;
// }
// catch (e) {
//     alert(e);
// }
// finally {
//     alert("Execution completed");
// }


var age = parseInt(prompt("Enter the age :"));
function checkAge(age) {
    if (age < 18) {
        throw "Not eligible to vote";
    }
    return "Eligible to vote";
}

try {
    alert(checkAge(age));
}
catch (e) {
    alert(e);
}
