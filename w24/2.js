// document.body is a direct shortcut to the <body> element.
// document.head is a direct shortcut to the <head> element.
// document.documentElement is the <html> element.
console.log(document.documentElement.children[1]);  // the <body>
console.log(document.children[0].children[1]);      // same thing

document.documentElement.children;      // HTMLCollection [head, body]
document.documentElement.children[0];   // <head>, same as document.head
document.documentElement.children[1];   // <body>, same as document.body

console.log(document.body.children);
console.log(document.body.children[0]);
console.log(document.body.children[1].children);
console.log(document.body.children[1].children[0]);

const note = document.querySelector(".note");
console.log(note.innerText);
console.log(note.innerHTML);
note.innerText = "Prices in <i>USD</i>";
note.innerHTML = "Prices in <i>USD</i>";