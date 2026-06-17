let steps =
parseInt(
localStorage.getItem("steps")
) || 0;

const updateBtn =
document.getElementById(
"updateSteps"
);

function loadSteps(){

const display =
document.getElementById(
"stepsDisplay"
);

const today =
document.getElementById(
"todaySteps"
);

if(display){

display.innerText = steps;

}

if(today){

today.innerText = steps;

}

}

if(updateBtn){

updateBtn.addEventListener(
"click",
()=>{

steps =
parseInt(
document.getElementById(
"stepInput"
).value
);

localStorage.setItem(
"steps",
steps
);

loadSteps();

updateBadges();

});

}