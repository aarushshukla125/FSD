function show(e){
    console.log("Helllooo...",e)
    // output the value of the input field
    console.log(e.target.value)
    // output the value of the input field using getElementById
    console.log(document.getElementById("msg").value)
}

function pressed(e) {
    const input = document.getElementById("msg");
    console.log("key:", e.key, "| value:", input.value);
}