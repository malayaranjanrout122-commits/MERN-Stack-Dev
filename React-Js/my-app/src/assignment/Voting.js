import React from 'react'

const Voting = () => {
    
const citizens = [
 {id:1,name:"Rahul",age:18},
 {id:2,name:"Priya",age:15},
 {id:3,name:"Rohan",age:23},
 {id:4,name:"Anita",age:17},
 {id:5,name:"Neha",age:31}
];
let count=0
let vote;
  return (
    <div>
      {citizens.map((val)=>
    {
        if(val.age>=18){
            count++
            vote="Elegible"
        }
        else{
            vote="not Elegible"
        }
        return(
            <div>
                <p key={val.id}>
                    name: {val.name}-
                    age: {val.age}-
                    {vote}
                </p>
            </div>
        )
    })}
    <h3>total elegible persons: {count}</h3>
    </div>
  )
}

export default Voting
