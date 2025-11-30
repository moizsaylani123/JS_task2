// 10)Voting Eligiblity
var age = prompt("Enter your Age")
if(age >= 18){
    alert("Eligible to Vote")
}
else if(age < 18 && age >= 16){
    alert("Soon Eligible to vote")
}
else if(age < 16){
    alert("Not Eligible to Vote")
}
else{
    alert("Invalid input")
}