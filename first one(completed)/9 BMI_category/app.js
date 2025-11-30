// 9) BMI Category
var weight = +prompt("enter your weight:")
if(weight){

    if(weight < 18.5){
        alert("Underweight")
    }
    else if(weight >= 18.5 && weight <= 24.9){
        alert("Normal")
    }
    else if(weight >= 25 && weight <= 29.9){
        alert("Over weight")
    }
    else if(weight > 30){
        alert("Obese")
    }

}else{
    alert("kindly enter valid number")
}