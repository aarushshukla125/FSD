const url = "https://dummyjson.com/products";
async function getdata(){
    const res =  await fetch(url);
    const data  = await res.json();
    renderUI(data);
}
getdata();

function renderUI(data){
    // console.log(data);
    const {products} = data;
    console.log(products);
    for (let i=0; i < products.length; i++){
        const newdiv = document.createElement("div");
        newdiv.innerHTML = `
        <img src="${products[i].thumbnail}">
        <h3>${products[i].title}</h3><p>${products[i].price}</p>
        `
        const parent = document.getElementById("root");
        parent.appendChild(newdiv);
    }
}