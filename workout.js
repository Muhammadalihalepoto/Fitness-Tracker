const workoutForm =
document.getElementById("workoutForm");

let workouts =
JSON.parse(
localStorage.getItem("workouts")
) || [];

function saveWorkouts(){

localStorage.setItem(
"workouts",
JSON.stringify(workouts)
);

}

function updateStats(){

const totalWorkouts =
document.getElementById("totalWorkouts");

const totalCalories =
document.getElementById("totalCalories");

if(totalWorkouts){

totalWorkouts.innerText =
workouts.length;

}

const calories =
workouts.reduce(
(sum, workout)=>
sum + Number(workout.calories),
0
);

if(totalCalories){

totalCalories.innerText =
calories;

}

}

function renderWorkouts(){

const workoutList =
document.getElementById("workoutList");

if(!workoutList) return;

workoutList.innerHTML = "";

workouts.forEach(
(workout,index)=>{

const li =
document.createElement("li");

li.innerHTML = `
<div class="history-item">

<h4>${workout.name}</h4>

<p>⏱ ${workout.duration} min</p>

<p>🔥 ${workout.calories} cal</p>

<p>📅 ${workout.date}</p>

</div>
`;

workoutList.appendChild(li);

});

}

function loadWorkouts(){

renderWorkouts();

updateStats();

}

if(workoutForm){

workoutForm.addEventListener(
"submit",
function(e){

e.preventDefault();

const exerciseName =
document.getElementById("exerciseName").value.trim();

const duration =
document.getElementById("duration").value;

const calories =
document.getElementById("calories").value;

if(
!exerciseName ||
!duration ||
!calories
){

alert("Please fill all fields");

return;

}

const workout = {

name: exerciseName,

duration: Number(duration),

calories: Number(calories),

date: new Date().toLocaleDateString()

};

workouts.push(workout);

saveWorkouts();

renderWorkouts();

updateStats();

if(
typeof updateChart === "function"
){
updateChart();
}

if(
typeof updateStreak === "function"
){
updateStreak();
}

if(
typeof updateBadges === "function"
){
updateBadges();
}

workoutForm.reset();

});

}

loadWorkouts();