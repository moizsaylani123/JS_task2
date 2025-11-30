// marksgrade
var per = prompt("Enter your marks")
if(per >= 90 && per <= 100){
    alert("A")
}
else if(per >= 80 && per <=89){
    alert("B")
}
else if(per >= 70 && per <=79){
    alert("C")
}
else if(per >= 60 && per <= 69){
    alert("D")
}
else if(per < 60){
    alert("Fail")
}
else{
    alert("Invalid percentage")
}