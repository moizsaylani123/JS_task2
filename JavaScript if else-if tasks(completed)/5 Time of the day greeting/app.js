// 5) time of the day greeting
var hour = prompt("Enter Your Hour")
if (hour < 12){
    alert("Good Morning")
}
else if (hour >= 12 && hour < 18){
    alert("Good After Noon")
}
else if (hour >= 18 && hour < 23){
    alert("Good Evening")
}
else{
    alert("Invalid Input or No. of Hour is invalid")
}