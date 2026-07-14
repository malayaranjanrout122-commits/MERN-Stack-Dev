//let url="https://jsonplaceholder.typicode.com/users"
function getUser(){
    fetch("https://jsonplaceholder.typicode.com/users")
    .then(response=>response.json())//ot converts response data to json
    .then(data=>{
        let list=document.querySelector("#userlist")
        list.innerHTML="";
        data.forEach(user=>{
            let li=document.createElement("li")
            li.textContent=user.email;
            list.appendChild(li)
        });
    })
.catch(err=>{
console.log("Error",err)
    })
}
//getUser()