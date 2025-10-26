

let button=document.querySelector("#button")
button.addEventListener("click",()=>{
    let color=document.querySelector("#colorPicker").value
    console.log(color)
   document.body.style.backgroundColor = color;

})