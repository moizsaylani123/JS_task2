// 1) Number Classification
let num = prompt("Enter Any Number");
if(num > 0){
    // its a positive number
    if(num%2 == 0){
        alert("Positive and Even number")
    }
    else if(num%2 != 0){
        alert("Positive and Odd number")
    }
}
else if( num < 0){
    // its a negative number
    if(num%2 == 0){
        alert("negative and Even number")
    }
    else if(num%2 != 0){
        alert("negative and Odd number")
    }
}
else if(num === 0){
    alert("This is Zero")
}
else{
    alert("Invalid Input")
}