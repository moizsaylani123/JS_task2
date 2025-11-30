// 10) Job Eligiblity based on experience and skills
let experience = prompt("Enter your Experience (in numbers)")
let skills = prompt("Enter your skill")
if(experience >= 5){
    if( skills == "advance"){
        alert("eligible for senior position")
    }
    else if (skills == "intermediate"){
        alert("Eligible for Mid-level position")
    }
}
else if(experience < 5){
    if( skills == "beginner"){
        alert("eligible for Entry-level position")
    }
    else if (skills == "intermediate"){
        alert("Eligible for Mid-level position")
    }
}