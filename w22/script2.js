// declararion
// function greet(name){
//     console.log(`Hello ${name}`);
// }
// // invocarion/rum
// greet("Aarush");
// greet("Ajay");

// function printprice(n,p){
//     const ans = p*100;
//     console.log(`${n} : ${Math.round(ans)}`);
// }
// printprice("Apple",2.49);

function add(a,b){
    console.log(a+b);
}
let result =  add(2,3);
console.log(result);
console.log(add(10,20)*2);

// function add(a,b){
//     return a+b;
// }
// let result =  add(2,3);
// console.log(result);
// console.log(add(10,20)*2);

function introduce(name, city) {
    console.log(`${name} lives in ${city}`);
}
introduce("Ajay");
introduce("Ajay","Pune","India");

function welcome(name = "Guest", city = "delhi") {
    console.log(`Welcome, ${name}! , lives in ${city}`);
}
welcome("Ravi");
welcome(undefined , "Jaipur");