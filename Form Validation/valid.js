function validateform(){
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    if (name==null || name==""){
        alert("Fill the space");
        return false;
    }
    if(email==null || email==""){
        alert("Email compulsary");
        return false;
    }
    if(password.length<8){
        alert("Password should contain more than 6 characters");
        return false;

    }
    return true;

}