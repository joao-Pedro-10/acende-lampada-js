const lampada = document.getElementById("lampada");

lampada.addEventListener("mouseover", acender);
lampada.addEventListener("mouseout",apagar);

 function acender(){
    lampada.scr = "on.png";
    document.body.style.background = "#7dff13ff"

 }
 function apagar(){
    lampada.scr = "on.png";
    document.body.style.background = "rgba(0, 0, 0, 1)"

 }