// 10) School Grade check Based on marks
let marks = prompt("Enter your marks");
let attendance = prompt("Enter Your attendance");
if (marks >= 75 && attendance >= 80){
    alert("Good Student")
}
else if (marks >= 75 && attendance < 80){
    alert("Needs to improve Attendance")
}
else if (marks < 75 && attendance >= 80){
    alert("Needs to improve Marks")
}
else if (marks < 75 && attendance < 80){
    alert("Needs Improvement in both")
}
else{
    alert("Invalid marks or attendance")
}