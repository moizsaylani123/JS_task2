// driving age and licence check
let age = prompt("Enter your age:")
let licenceStatus = prompt("Enter your licence status")
if (age >= 18 && licenceStatus === "yes"){
    alert("Eligible to drive")
}
else if (age < 18 && licenceStatus === "yes"){
    alert("Not Eligible to drive by age")
}
else if (age >= 18 && licenceStatus === "no"){
    alert("You need a licence to drive")
}
else{
    alert("Invalid input, please check your licence status")
}