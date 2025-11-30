var age = prompt("Please Enter your Age");
if((age > 0 ) && (age <= 12)){
    alert("you're a child")
}
else if((age >= 13)&&(age <= 19)){
    alert("You're a teenager")
}
else if((age >= 20)&&( age <= 59)){
    alert("You're an Adult")
}
else if(age >= 60){
    alert("You're a Senior citizen")
}
else{
    alert("invalid Input")
}