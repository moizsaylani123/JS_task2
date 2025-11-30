// 2) age group classification
let age = prompt("enter age:")
if (age >= 18){
    if(age >= 60){
        alert("Senior Citizen")
    }
    else if( age < 60){
        alert("Adult")
    }
}
else if (age < 18){
    if(age >= 13){
        alert("Teenager")
    }
    else if( age < 13){
        alert("Child")
    }
}
else{
    alert("invalid Input")
}