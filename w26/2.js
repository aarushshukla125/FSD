let seconds = 1;
let id = null;

function displayTime(){
    document.getElementById("time").innerText = seconds;
    seconds++;
}

function handleClick(){
    x = window.setInterval(displayTime,1000);
}

function handleStop(){
    window.clearInterval(x);
}