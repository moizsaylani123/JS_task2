// Agar marks ≥ 90, toh “A” grade.
// o Agar marks ≥ 75, toh “B” grade.
// o Agar marks ≥ 50, toh “C” grade.
// o Agar marks < 50, toh “Fail”.
var marks = prompt("Enter Marks");
if (marks >= 90){
    alert("A")
}
else if (marks >= 75){
    alert("B")
}
else if(marks >= 50){
    alert("C")
}
else if(marks < 50){
    alert("Fail")
}
else{
    alert('Invalid Input')
}
