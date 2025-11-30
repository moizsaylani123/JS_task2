// 9)Bmi category 
let height = prompt("Enter your height")
let weight = prompt("Enter your weight")
if(height > 0 && weight > 0){
    if(weight < 18.5){
        alert("underweight")
    }
    else if(weight >= 18.5 && weight < 25){
        alert("Normal weight")
    }
    else if(weight >= 25){
        alert("overweight")
    }
}
else if (height <= 0 && weight <= 0){
    alert("Invalid input")
}