//array

// let arr=[23,45,78,90,84,53,32,21,41]
// console.log(arr.length)
// console.log(arr)
// console.log(arr[0])
// console.log(arr[-1])

//loop over an array

// let arr=["iron man","bat man","spyder man"]
// // for(let i=0;i<arr.length;i++)
// // {
// //     console.log(arr[i])
// // }
// for(let i of arr)//for-of loop
// {
//     console.log(i)
// }

//array methods :-

// let food=["burger","pizza","momos","panipuri"]
// food.push("dahibara")
// console.log(food)
// food.unshift("chowmin")
// console.log(food)

// food.shift()
// console.log(food)

//toString()->

// let marks=[34,56,78,90,43]
// let mark=marks.toString()
// console.log(mark)
// console.log(marks)

//concat

let food=["burger","pizza","momos","panipuri"]
let drinks=["mozito","mocktail","cocktail"]
let vegetable=["potato","onion","brinjal"]
console.log(res)
res1=res.concat(vegetable)
console.log(res1)let res=food.concat(drinks)


//slice

// let arr=[34,56,78,90,43,44,55,66]
// console.log(arr.slice(2,5))//78,90,43
// console.log(arr.slice(0,6))
// console.log(arr.slice(2))
// console.log(arr.slice(-3))
// console.log(arr.slice(4,-2))

//splice

// let months=["jan","march","april","jun"]
// console.log(months)

// months.splice(0,2)
// console.log(months)

// let marks=[78,90,54,32,98,25,70]
// let sum=0
// for(let i=0;i<marks.length;i++)
// {
//     sum=sum+marks[i]
// }
// console.log("total mark",sum)
// let avg=sum/marks.length
// console.log("avg",avg)

// let price=[789,543,590,432,489]
// let newprice;
// for(let i=0;i<price.length;i++)
// {
//      newprice=price[i]-(price[i]*10/100)
//      price[i]=newprice
// }
// console.log("newprice",price)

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