// 4) discount based on age or membership
var age = prompt('enter your age')
var membership = prompt("Enter your membership")
if(age < 18 || membership == "gold"){
    alert("10% discount")
}
else if(age >= 18 && membership == "silver"){
    alert("5% discount")
}
else if(age >= 18 && membership == "none"){
    alert("No Discount")
}
else{
    alert("Invalid Input")
}