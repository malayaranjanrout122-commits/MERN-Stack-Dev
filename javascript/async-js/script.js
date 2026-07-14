// console.log("one")
// console.log("two")
// setTimeout(()=>{
//    console.log("three")
// },4000)
// console.log("four")
// console.log("five")

//callback function

// function sum(a,b){
//     console.log(a+b)
// }
// function calc(a,b,sub){//callback function
//     sub(a,b)
// }
// calc(1,2,sum)//function passed as an argument -(sum)


// function great(name){
//     console.log("hello "+name)
// }
// function user(na,xyz){
//     xyz(na)
// }
// user("malaya",great)


// function getData(dataId,getNextData){
//     setTimeout(()=>{
//         console.log("data",dataId)
//         if(getNextData){
//             getNextData()
//         }
//     },4000)
// }
// console.log("getting data1")
// getData(1,()=>{
//     console.log("getting data2")
// getData(2,()=>{
//     console.log("getting data3") 
// getData(3,()=>{
//     console.log("getting data4")
// getData(4,()=>{
//     console.log("getting data5")
//     getData(5)
// })
// })
// })
// })


// promise

// let promise=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         console.log("i am promise")
//          resolve("success")
//         // reject("rejected")
//     },8000)
// })


//soliution of callback hell

// function getData(dataId){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",dataId)
//             resolve("success")
//         },5000)
//     })
// }

// getData(1)
//     .then(()=>{
//         return getData(2)
//         .then(()=>{
//             return getData(3)
//             .then(()=>{
//                 return getData(4)
//             })

//         })
//     })

//example 

// const getPromise=()=>{
//     return new Promise((resolve,reject)=>{
//         console.log("iam promise")
//         resolve("success")
//     })
// }
// let promise=getPromise();

// promise.then((res)=>{
//     console.log("fullfilled",res)
// })
// promise.catch((err)=>{
//     console.log("rejected",err)
// })

// function API(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("wehether")
//             resolve("fullfiled")
//         },6000)
//     })
// }

// async function getWhetherData(){
//     await API
// }



function getData(dataId){
  return new Promise((resolve,reject)=>{
      setTimeout(()=>{
 


            console.log("data",dataId)
            resolve("success")
        },5000)    
     })
 }
 async function getAllData(){
    await getData(1)
    await getData(2)
    await getData(3)

    
 }
 getAllData()