// 6) Temperature check
let temp = prompt("enter your area's Temperature")
if(temp < 0 || temp > 35){
    console.log("Wear Heavy Cloths");
}
else if(temp >= 0 && temp <= 20){
    console.log("Wear a Jacket");
}
else if(temp > 20 && temp <= 30){
    console.log("Wear light cloths");
}
else{
    console.log("Invalid Input");
}