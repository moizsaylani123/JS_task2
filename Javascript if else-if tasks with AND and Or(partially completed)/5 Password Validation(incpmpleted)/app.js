// 5) Password Validation
// Password input lo
var password = prompt("Enter your password:");

// Length check
if (password.length < 8) {
    alert("Password too short");
} else {
    // Uppercase letter aur number check
    var hasUpper = false;
    var hasNumber = false;

    for (var i = 0; i < password.length; i++) {
        var char = password[i];
        if (char >= 'A' && char <= 'Z') {
            hasUpper = true;
        }
        if (char >= '0' && char <= '9') {
            hasNumber = true;
        } 
    }

    // Final validation
    if (hasUpper && hasNumber) {
        alert("Strong password");
    } else {
        alert("Weak password");
    }
}// mujhe is code ko chang karna hay awr refine karna hay

var num = 12;
var table_length = 12;
for(var e = 1; e <= table_length; e++){
    document.write(num + " x " + e + " = " + (num*e) + "<br>")
}

