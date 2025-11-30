// 6)Discount Eligiblity
var amount = prompt("Enter your Amount please.")
if(amount >= 5000){
    alert("20% Discount")
}
else if(amount >= 2000){
    alert("10% Discount")
}
else if (amount < 2000){
    alert('No discount Available')
}
else{
    alert('Invalid Input')
}