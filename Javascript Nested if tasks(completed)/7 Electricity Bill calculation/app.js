// 7) Electricity bill calculation based on units and time of day
let units = prompt("Enter Units") 
let time = prompt("Enter Your day of time (Day/Night)")
if (units > 300){
    if (time == "day"){
        alert("12Rs per unit")
    }
    else if (time == "night"){
        alert("10Rs per unit")
    }
}
else if (units <= 300){
    if (time == "Day"){
        alert("5Rs per unit")
    }
    else if (time == "night"){
        alert("6Rs per unit")
    }
}