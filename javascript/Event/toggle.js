let newbtn=document.querySelector("#mode")
let current="light"
// newbtn.addEventListener("click",()=> {
//     if(current==="light"){
//         current="dark";
//         document.querySelector("body").style.backgroundColor="black"

//     }
//     else{
//         current="light";
//         document.querySelector("body").style.backgroundColor="white"

//     }
//     console.log(current)
// })
newbtn.addEventListener("click",()=> {

     if(current==="light"){ 
        current="dark"
        document.querySelector("body").style.backgroundColor="black"
     } 
     else if(current==="dark"){
        current="red" 
        document.querySelector("body").style.backgroundColor="red"
     }  
     else if(current==="red"){
        current="green" 
        document.querySelector("body").style.backgroundColor="green"
     }  
     else if(current==="green"){
        current="blue" 
        document.querySelector("body").style.backgroundColor="blue"
     }  
    
     
     else{
        current="light"
        document.querySelector("body").style.backgroundColor="white"

     }

         })