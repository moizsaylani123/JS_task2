// 10) exam eligiblity
var per  = +prompt("enter your Exam percentage:")
if (per >= 75){
    alert("eligible for exams")
}
else if (per >= 60 && per <= 74){
    alert("Warning: Attend more classes")
}
else if (per < 60){
    alert("Not Eligible for exams")
}
else{
    alert("/!\\ Invalid Input")
}