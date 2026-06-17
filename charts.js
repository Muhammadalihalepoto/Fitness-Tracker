let fitnessChart = null;

function updateChart(){

const canvas =
document.getElementById(
"fitnessChart"
);

if(!canvas) return;

const workouts =
JSON.parse(
localStorage.getItem(
"workouts"
)
) || [];

const weeklyData =
[0,0,0,0,0,0,0];

workouts.forEach(
(workout)=>{

if(!workout.date) return;

const day =
new Date(
workout.date
).getDay();

weeklyData[day] +=
Number(
workout.calories
) || 0;

});

if(fitnessChart){

fitnessChart.destroy();

}

fitnessChart =
new Chart(canvas,{

type:"bar",

data:{

labels:[
"Sun",
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat"
],

datasets:[{

label:"Calories Burned",

data:weeklyData,

backgroundColor:"#38bdf8",

borderRadius:10

}]

},

options:{

responsive:true,

maintainAspectRatio:false

}

});

}