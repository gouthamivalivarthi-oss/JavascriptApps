// event logic
let btnvalue = document.getElementById("demo");
let infovalue = document.getElementById("info").value;
function first(){
    alert("HI");
}
function second(){
    alert("Hello");
}
const overlogic = () => {
    infovalue.style.color= "blue";
}
const outlogic= () => {
    infovalue.style.color="";
}
//btnvalue.onclick = first();
//btnvalue.onclick = second();
btnvalue.addEventListener("click",first);
btnvalue.addEventListener("click",second);
infovalue.addEventListener("mouseover", overlogic);
infovalue.addEventListener("mouseout", outlogic);

