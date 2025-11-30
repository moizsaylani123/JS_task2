// 5)voting eligiblity based on age and nationality
let age = prompt("Enter your age")
let nationality = prompt("enter your nationality")
if (age >= 18 && nationality == "pakistani"){
    alert("Eligible to vote")
}
else if (age < 18){
    alert("Not Eligible")
}
else if(age != "pakistani"){
    alert("Not eligble due to nationality")
}
else{
    alert("/!\\Invalid input")
}