// 3) grade Classification
let marks = prompt("Enter your marks")
if(marks >= 90){
    alert("A grade")
}
else if(marks >= 75 && marks < 90){
    if(marks >= 80){
        alert("B grade")
    }
    else if(marks < 80){
        alert("C grade")
    }
}
else if(marks < 75){
    alert("fail")
}
else{
    alert("Invalid Input")
}