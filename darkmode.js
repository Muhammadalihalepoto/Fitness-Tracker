const darkBtn =
document.getElementById(
"darkModeBtn"
);

if(darkBtn){

darkBtn.addEventListener(
"click",
()=>{

document.body.classList.toggle(
"dark"
);

localStorage.setItem(
"theme",
document.body.classList.contains(
"dark"
)
);

});

}

function loadTheme(){

const savedTheme =
localStorage.getItem(
"theme"
);

if(savedTheme === "true"){

document.body.classList.add(
"dark"
);

}

}