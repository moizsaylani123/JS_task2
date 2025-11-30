// 8) Login Authentication
let username = prompt("Enter username")
let password = prompt("Enter password")
if (username == "admin"){
    if(password == "admin123"){
        alert("login Successfull")
    }
    else if(password != "admin123"){
        alert("incorrect password")
    }
}
else if(username != "admin"){
    alert("Incorrect Username")
}
