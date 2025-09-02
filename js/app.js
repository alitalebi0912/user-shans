let userform = document.getElementById("userform")
let btn = document.getElementById("btn")


let requst = Math.floor(Math.random()*1000)


userform.addEventListener("submit" , function(e){

    console.log(e.target.btn.value);
    

    e.preventDefault()


    let allnember = e.target.btn.value 

if(allnember< requst){
    console.log("عددت کوچیکه");    
}
else if(allnember>requst){
        console.log("عددت بزرگه");
}
else if(allnember==requst){
        console.log("افرین");
}


let nembershans = 5

if(allnember!==requst){
  nembershans--  
}

console.log(nembershans);





})






