// 9) Age Verification
var age = prompt('Enter Your Age:')
if(age >= 18){
    alert("Adult")
}
else if(age >= 13 && age <= 17){
    alert("Teenager")
}
else if(age < 13){
    alert("child")
}
else{
    alert("Invalid Input")
}