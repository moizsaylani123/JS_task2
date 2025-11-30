// 4) Discount Eligiblity
let amount = prompt("Enter your Purchasing amount")
let membership = prompt("Enter your membership")
if (amount >= 5000){
    if (membership == "gold"){
        alert("20% Discount")
    }
    else if (membership == "silver"){
        alert("15% Discount")
    }
    else if (membership == "bronze"){
        alert("10% Discount")
    }
}
else if (amount < 5000){
    if (membership == "gold"){
        alert("5% Discount")
    }
    else if (membership == "silver"){
        alert("3% Discount")
    }
    else if (membership == "bronze"){
        alert("No Discount")
    }
}
else {
    alert("Invalid Input")
}