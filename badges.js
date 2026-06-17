// ==========================
// BADGES.JS
// ==========================

function updateBadges(){

const workouts =
JSON.parse(
localStorage.getItem(
"workouts"
)
) || [];

const streak =
parseInt(
localStorage.getItem(
"streak"
)
) || 0;

const glasses =
parseInt(
localStorage.getItem(
"glasses"
)
) || 0;

const steps =
parseInt(
localStorage.getItem(
"steps"
)
) || 0;

// Total Calories

const totalCalories =
workouts.reduce(
(sum, workout)=>
sum + Number(
workout.calories
),
0
);

// First Workout

if(workouts.length >= 1){

document
.getElementById("badge1")
.classList.add(
"unlocked"
);

}

// 7 Day Streak

if(streak >= 7){

document
.getElementById("badge2")
.classList.add(
"unlocked"
);

}

// 5000 Calories

if(totalCalories >= 5000){

document
.getElementById("badge3")
.classList.add(
"unlocked"
);

}

// 10000 Calories

if(totalCalories >= 10000){

document
.getElementById("badge4")
.classList.add(
"unlocked"
);

}

// Water Master

if(glasses >= 8){

document
.getElementById("badge5")
.classList.add(
"unlocked"
);

}

// Step Champion

if(steps >= 10000){

document
.getElementById("badge6")
.classList.add(
"unlocked"
);

}

}