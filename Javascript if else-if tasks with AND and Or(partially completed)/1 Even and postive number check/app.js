// 1) even and postive number check
var num = prompt("Enter your number")
if(num%2 == 0 && num > 0){
    alert("Even and Positive")
}
else if(num%2 == 0 && num < 0){
    alert("Even but Negative number")
}
else if(num%2 != 0){
    alert("Odd number")
}
else{
    alert("Invalid Input")
}