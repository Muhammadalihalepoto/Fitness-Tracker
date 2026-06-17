const bmiBtn =
document.getElementById("calculateBMI");

function calculateBMI(){

const height =
parseFloat(
document.getElementById("height").value
);

const weight =
parseFloat(
document.getElementById("weight").value
);

if(
!height ||
!weight ||
height <= 0 ||
weight <= 0
){

alert(
"Please enter valid height and weight"
);

return;

}

const bmi =
weight /
Math.pow(
height / 100,
2
);

const bmiValue =
bmi.toFixed(1);

let status = "";

if(bmi < 18.5){

status = "Underweight";

}
else if(bmi < 25){

status = "Normal Weight";

}
else if(bmi < 30){

status = "Overweight";

}
else{

status = "Obese";

}

document.getElementById(
"bmiValue"
).innerText =
"BMI: " + bmiValue;

document.getElementById(
"bmiStatus"
).innerText =
status;

localStorage.setItem(
"bmiValue",
bmiValue
);

localStorage.setItem(
"bmiStatus",
status
);

document.getElementById(
"height"
).value = "";

document.getElementById(
"weight"
).value = "";

}

if(bmiBtn){

bmiBtn.addEventListener(
"click",
calculateBMI
);

}

function loadBMI(){

const savedBMI =
localStorage.getItem(
"bmiValue"
);

const savedStatus =
localStorage.getItem(
"bmiStatus"
);

if(savedBMI){

document.getElementById(
"bmiValue"
).innerText =
"BMI: " + savedBMI;

}

if(savedStatus){

document.getElementById(
"bmiStatus"
).innerText =
savedStatus;

}

}

loadBMI();