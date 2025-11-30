// 20 leapyear
var year = prompt("enter the year:")
if( year%400 == 0){
    alert("Leap Year")
}
else if(year%4 == 0 && year%100 != 0){
    alert("leap year")
}
else{
    alert("Not a leap Year")
}
