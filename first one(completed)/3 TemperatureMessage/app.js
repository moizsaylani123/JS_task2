var temp = prompt("Kindly, enter your region's temperature")
if(temp < 0){
    alert("Freezing cold")
}
else if(temp >= 0 && temp <= 15){
    alert("Cold weather")
}
else if(temp >= 16 && temp <= 30){
    alert("Pleasant Day")
}
else if(temp > 30){
    alert("Hot day")
}
else{
    alert("invalid input")
}