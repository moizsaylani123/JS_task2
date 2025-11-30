// 7) speeding ticket

var speed = prompt('Enter your speed')
if (speed < 60) {
    alert('Safe Driving')
}
else if (speed >= 60 && speed < 80) {
    alert('Warning: Speed limit approching')
}
else if (speed >= 80) {
    alert("Speed Voilation! Fine Imposed")
}
else {
    alert("Invalid Input")
}
