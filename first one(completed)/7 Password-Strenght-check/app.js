// 7 pass strength check
var pass = prompt("Enter your Password:")
if (pass.lenght >= 1 && pass.length <= 6){
    alert("Weak password")
}
else if (pass.length >= 6 && pass.length <= 10){
    alert("Moderate Password")
}
else if (pass.length > 10){
    alert("Strong Password")
}
else if (pass == null){
    alert("Please enter password")
}
else {
    alert("please Enter Valid password")
}