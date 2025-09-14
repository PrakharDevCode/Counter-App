let increament = document.getElementById("a1");
increament.addEventListener("click",function(){
    let selct1 = document.querySelector(".border h1");
    let count = parseInt(selct1.textContent);
    count=count+1
    selct1.textContent = count;
    decreament.disabled = false;
})

let reset = document.getElementById("a2");
reset.addEventListener("click",function(){
    let select1 = document.querySelector(".border h1");
    select1.textContent = 0;
})

let decreament = document.getElementById("a3");
decreament.addEventListener("click",function(){
    let element1 = document.querySelector(".border h1");
    let count = element1.textContent;
    if(count>0){
        count--;
        element1.textContent = count;
    }
    if(count===0){
        decreament.disabled = true;
        // console.log(decreament.disabled)
    }
})