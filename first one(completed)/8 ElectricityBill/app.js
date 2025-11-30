// 8 electricity bill
var units = +prompt("Enter units:")
var rate;
var bill;
if (!isNaN(units) && units >= 0) {

    if (units <= 100) {
        rate = 5
    }
    else if (units <= 200) {
        rate = 7
    }
    else if (units <= 500) {
        rate = 10
    }
    else {
        rate = 12
    }

    bill = units * rate;
    alert(`Your bill is: ${bill}`)
}
else {
    alert("Please enter valid numeric units")
}
