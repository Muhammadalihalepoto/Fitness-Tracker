let glasses =
parseInt(
localStorage.getItem("glasses")
) || 0;

const addGlass =
document.getElementById("addGlass");

const removeGlass =
document.getElementById("removeGlass");

function updateWater(){

const glassText =
document.getElementById(
"glassCount"
);

const percent =
document.getElementById(
"waterPercent"
);

if(!glassText || !percent) return;

glassText.innerText = glasses;

percent.innerText =
`${Math.min(
(glasses/8)*100,
100
)}%`;

localStorage.setItem(
"glasses",
glasses
);

}

function loadWater(){

updateWater();

}

if(addGlass){

addGlass.addEventListener(
"click",
()=>{

if(glasses < 8){

glasses++;

updateWater();

updateBadges();

}

});
}

if(removeGlass){

removeGlass.addEventListener(
"click",
()=>{

if(glasses > 0){

glasses--;

updateWater();

}

});
}