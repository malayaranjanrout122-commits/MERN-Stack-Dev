// let division=document.querySelector("div")
// console.log(division)
// let demo=division.getAttribute("id")
// console.log(demo)

// let para=document.querySelector("p")
// console.log(para.setAttribute("newclass","pigeon"))


let div1=document.querySelector("div")
// div.style. backgroundColor="green"
// div.style.color="yellow"
// div.style.fontSize="40px"
// div.innerText="malaya"
// // div.style.visibility="hidden"
div1.style.height="200px"
div1.style.width="200px"
// div.style.fontWeight="bolder"

let newbutton=document.createElement("button")
newbutton.innerText="click me"
console.log(newbutton)
let div=document.querySelector("div")
// div.append(newbutton)
// div.prepend(newbutton)
// div.after(newbutton)
div.before(newbutton)
let para=document.querySelector("p")
para.remove()
let para1=document.querySelector("div")
para1.remove()

let newtag=document.createElement("h1")
newtag.innerText="malayaranjan rout"