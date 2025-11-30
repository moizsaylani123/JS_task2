// 6) eligiblity for scholarship based on marks and family income
let marks = prompt("Enter your marks")
let income = prompt("Enter your family income")
if (marks >= 85){
    if (income < 500000){
        alert("Eligible for scholarship")
    }
    else if(income >= 500000){
        alert("Not Eligible due to high family income")
    }
}
else if (marks < 85){
    alert("Not Eligible for scholarship")
}
else{
    alert("Invalid input")
}