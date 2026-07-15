import React from 'react'

const Electricity = () => {
    const consumers = [
 {id:1,name:"Ram",units:120},
 {id:2,name:"Shyam",units:280},
 {id:3,name:"Rita",units:450},
 {id:4,name:"Mohan",units:90}
];

  return (
    <div>
        <h1>total electricity bill:</h1>
        {consumers.map((val)=>{
            let bill=0
            if(val.units<=100){
                bill=val.units*5
            }
            else if(val.units>=101&&val.units<=300){
                bill=val.units*7
            }
            else{
                bill=val.units*10
            }
            return(
                <div>
                    <p key={val.id}>
                       name: {val.name}-
                      units:  {val.units}-
                      total bill:  {bill}
                        </p>
                </div>
            )
        }
        )}
      
    </div>
  )
}

export default Electricity
