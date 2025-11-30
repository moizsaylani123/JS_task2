// 5 traffic light system
var lightColor = prompt("Enter traffic light color:")
if (lightColor == "red" || lightColor == "Red"){
    alert("Stop")
}
else if( lightColor == "yellow" || lightColor == "Yello"){
    alert("Get Ready")
}
else if( lightColor == "green" || lightColor == "Green"){
    alert("Go!")
}
else{
    alert('/!\\ Invalid signal')
}