var username = +prompt("Enter username")
var pass = +prompt("Enter your password")
if(username == "admin" && pass == 1234){
    document.write("Login Successful")
}
else if(username == "" || pass == ""){
    document.write("please Enter Username and password")
}
else{
    document.write("Invalid credintals")
}