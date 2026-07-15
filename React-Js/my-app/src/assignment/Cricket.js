import React from 'react'

const Cricket = () => {
    const scores = [
 {player:"Virat",runs:85},
 {player:"Rohit",runs:120},
 {player:"Gill",runs:45},
 {player:"Hardik",runs:65},
 {player:"Rahul",runs:30}
];
  return (

    <div>
        <h1>cricket scores:-</h1>
      {scores.map((val)=>{
        return(
            <div>
                <p>{val.player}-{val.runs>=100?"century":"half-century"}</p>
            </div>
        )
      }
    )}
    </div>
  )
}

export default Cricket
