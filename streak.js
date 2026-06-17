let streak =
parseInt(
localStorage.getItem("streak")
) || 0;

let lastWorkoutDate =
localStorage.getItem(
"lastWorkoutDate"
);

function loadStreak(){

const streakElement =
document.getElementById(
"streakCount"
);

if(streakElement){

streakElement.innerText =
streak + " Days";

}

}

function updateStreak(){

const today =
new Date()
.toISOString()
.split("T")[0];

if(lastWorkoutDate === today){

document.getElementById(
"streakCount"
).innerText =
streak + " Days";

return;

}

if(lastWorkoutDate){

const lastDate =
new Date(lastWorkoutDate);

const currentDate =
new Date(today);

const diffDays =
Math.floor(
(currentDate - lastDate) /
(1000 * 60 * 60 * 24)
);

if(diffDays === 1){

streak++;

}else{

streak = 1;

}

}else{

streak = 1;

}

lastWorkoutDate =
today;

localStorage.setItem(
"streak",
streak
);

localStorage.setItem(
"lastWorkoutDate",
today
);

document.getElementById(
"streakCount"
).innerText =
streak + " Days";

}