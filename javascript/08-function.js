// function fun(a){
//     let count=0;
//     for(let i=0;i<a.length;i++)
//     {
//         if(a[i]=="a"||a[i]=="e"||a[i]=="i"||a[i]=="o"||a[i]=="u"){
//             count++
//         }
//     }
//     return count
// }

// console.log(fun("edcucationii"))

//type A function

// function myFun(){
//     console.log("today is a good day")
// }
// myFun()

// type B

// function myFun(a,b)
// {
//     console.log(a+b)
// }
// myFun(12,54)

//for each loop

// let arr=[1,2,3,4,5,6,7,8,9]
// arr.forEach(function print(val){
//     console.log(val)
// })

// arr.forEach((val)=>{
//     console.log(val)
// })

//example of map function

let marks=[89,86,34,91,32,64,92,45]
let newmark=marks.filter((val)=>{
    return val > 90;
})
console.log(marks)
console.log(newmark)