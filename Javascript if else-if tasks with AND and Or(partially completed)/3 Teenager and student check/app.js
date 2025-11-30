// 3) teenager and student check
var age = prompt("Enter your age")
var stud_stats = prompt("Enter your student status")
if (age >= 13 && age <= 19 && stud_stats == "yes"){
    alert("teenager and student")
}
else if(age >= 13 && age <= 19 && stud_stats == "no"){
    alert("Teenager but not a Student")
}
else if(age < 13 || age > 19){
    alert("Not a teenager")
}
else{
    alert("Invalid Input")
}