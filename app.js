document.addEventListener(
"DOMContentLoaded",
function(){

if(
typeof loadWorkouts ===
"function"
){
loadWorkouts();
}

if(
typeof loadBMI ===
"function"
){
loadBMI();
}

if(
typeof loadWater ===
"function"
){
loadWater();
}

if(
typeof loadSteps ===
"function"
){
loadSteps();
}

if(
typeof loadTheme ===
"function"
){
loadTheme();
}

if(
typeof loadStreak ===
"function"
){
loadStreak();
}

if(
typeof updateChart ===
"function"
){
updateChart();
}

if(
typeof updateBadges ===
"function"
){
updateBadges();
}

}
);