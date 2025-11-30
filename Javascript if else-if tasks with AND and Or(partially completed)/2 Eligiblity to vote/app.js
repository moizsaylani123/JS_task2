// 2)Eliblity to vote
var age = prompt("Enter your Age")
var citizenship = prompt("Enter your citizenship")
if(age >= 18 && (citizenship == "india" || citizenship == "India")){
    alert("Eligible to vote")
}
else if(age < 18 && (citizenship == "india" || citizenship == "India")){
    alert("Not Eligible to vote")
}
else if(citizenship != "India" || citizenship != "india"){
    alert("Not eligible due to citizenship")
}
else{
    alert("Invalid Input")
}