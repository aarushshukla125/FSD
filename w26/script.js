function add(a, b) {
    return a + b;
}
function multiply(a, b) {
    return a * b;
}
function subtract(a, b) {
    return a - b;
}
function calculate(a,b,cb){
    if (a <0 || b < 0) {
        return "Invalid input";
    }
    return cb(a,b);
}

// callind a function normally inside function is NOT a callback function, but passing a function as an argument is a callback function.

// const x = 5;
// const y = 10;

// const result = calculate(x,y,add);
// console.log(result); 

// const result2 = calculate(x,y,multiply);
// console.log(result2);

// const result3 = calculate(x,y,subtract);
// console.log(result3);

// console.log(calculate(1,2,Math.max));
console.log(calculate(1,2,console.log));