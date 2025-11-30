// 9) working hours and overtime pay
let workingHours = prompt("Enter Working Hours")
let HourlyRate = prompt("Enter hourly rate");
if (workingHours > 40 && HourlyRate > 200){
    alert("Overtime Pay Applicable")
}
else if ( workingHours > 40 && HourlyRate <= 200){
    alert("No overtime pay")
}
else if (workingHours <= 40){
    alert("no overtime")
}
else{
    alert("please check your input")
}