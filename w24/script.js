// stack overflow : recall

console.log(x);    // undefined
var x = 10;

// functions is read in memory phase therefore it runs even tho we call it before
console.log(hello(1, 2));
function hello(a, b) {
    return a + b
}


// var is functioned scope but not block scope so a variable declared with var inside function can not be used outside

console.log(y);
// let y = 10;      refference error: can't access y before initialization (hoisted but not initialized)

function printGrade(marks) {
    if (marks >= 50) {
        let grade = "Pass";
        console.log(grade);
    }
    console.log(grade);
}
printGrade(80);
console.log(grade);   // reference error: grade is not defined (as block scope is only accessible inside the block)