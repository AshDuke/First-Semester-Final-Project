var button = document.createElement("button");
button.textContent = "Turn on/off dark mode";

var cont = document.getElementById("cont");

var darkmode = 0;
button.addEventListener("click", function(){
    darkmode++;
    var body = document.getElementById("body");
    var h2 = document.querySelectorAll("h2");
    var h3 = document.querySelectorAll("h3");
    var ol = document.querySelectorAll("ol");
    var ul = document.querySelectorAll("ul");
    var p = document.querySelectorAll("p");
    var h4 = document.querySelectorAll("h4");
    if (darkmode % 2 == 1){
        body.setAttribute(
            "style", 
            "background-color: black;"
        )
        h2.forEach(el => {
            el.setAttribute("style","color: gray;");
        });
        h4.forEach(el => {
            el.setAttribute("style","color: gray;");
        });
        h3.forEach(el => {
            el.setAttribute("style","color: gray;");
        });
        ol.forEach(el => {
            el.setAttribute("style","color: gray;");
        });
        ul.forEach(el => {
            el.setAttribute("style","color: gray;");
        });
        p.forEach(el => {
            el.setAttribute("style","color: gray;");
        });
    } else if (darkmode % 2 == 0){
        body.setAttribute(
            "style", 
            "background-color: azure;"
        )
        h2.forEach(el => {
            el.setAttribute("style","color:cornflowerblue;");
        });
        h4.forEach(el => {
            el.setAttribute("style","darkslategray;");
        });
        h3.forEach(el => {
            el.setAttribute("style","color:blue;");
        });
        ol.forEach(el => {
            el.setAttribute("style","color:crimson;");
        });
        ul.forEach(el => {
            el.setAttribute("style","color:crimson;");
        });
        p.forEach(el => {
            el.setAttribute("style","darkslategray;");
        });
    }
});
cont.prepend(button);

button.style.height = "50px";
button.style.width = "150px"
button.style.margin = "20px";
button.style.marginBottom = "15px";
button.style.backgroundColor = "antiquewhite";
button.style.border = "2px solid black";

function changeColor(element){
    //code used from previous javascript competition code
    var letters = "0123456789ABCDEF";
    var color = "#";
    for (var i = 0; i < 6; i++){
        color += letters[Math.floor(Math.random() * 16)];
    }
    element.style.color = color;
}

var recButton = document.createElement("button");
recButton.textContent = "Short Survey";
cont.prepend(recButton);

recButton.style.height = "50px";
recButton.style.width = "150px"
recButton.style.margin = "20px";
recButton.style.marginBottom = "15px";
recButton.style.backgroundColor = "antiquewhite";
recButton.style.border = "2px solid black";

recButton.addEventListener("click", function () {
var feedback = prompt("What did you think of the webpage? How could we improve it?");
if (feedback !== null) {
    alert("Thank you for your input!");
} else {
    alert("Ok.")
}
});

setInterval(addNumber, 1000);
var run = 0;
var time = document.createElement("p");
function addNumber(){
    run = run + 1;
    time.textContent = "Time on page: " + run;
    cont.appendChild(time);
}

var end = document.getElementById("end");
cont.appendChild(end);

var author = document.createElement("p");
author.textContent = "Created by Asher Duke.";
cont.appendChild(author);
