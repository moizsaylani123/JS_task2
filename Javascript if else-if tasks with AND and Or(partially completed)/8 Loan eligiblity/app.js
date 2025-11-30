// 8) Loan Eliiblity
let salary = prompt("Enter your Salary")
let creditScore = prompt("Enter your credit Score")
if (salary >= 50000 && creditScore >= 700){
    alert("loan Approved")
}
else if(salary >= 50000 || creditScore >= 700){
    alert("Load pending")
}
else{
    alert("Load denied")
}