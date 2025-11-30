let list=document.querySelector("#itemList");
let button=document.querySelector("#addBtn");

button.addEventListener("click",function(){

    let newItem = document.createElement("li");
    newItem.textContent="New Item";

    let position = list.children.length+1;

    if (position % 2!==0){
        newItem.style.fontWeight="bold";
        newItem.style.color="blue";
    }else{
        newItem.style.fontStyle="italic";
        newItem.style.color="red";
    }
    list.appendChild(newItem);
});