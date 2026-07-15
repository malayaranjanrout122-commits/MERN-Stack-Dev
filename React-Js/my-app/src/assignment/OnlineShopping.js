import React from 'react'

const OnlineShopping = () => {
    const orders = [
 {id:101,customer:"Rahul",amount:2500},
 {id:102,customer:"Priya",amount:700},
 {id:103,customer:"Rohan",amount:3500},
 {id:104,customer:"Neha",amount:1200}
];
 let shipping;

  return (
    
    <div>
      {orders.map((val)=>{
        if(val.amount>2000){
            shipping="free"
        }
        else{
            shipping=100
           val.amount=val.amount+100
        }
        return(
            <div>
                <p>
                    name: {val.customer}  -
                    shipping charges: {shipping}  -
                    total amount: {val.amount}
                </p>
            </div>
        )
      })}
    </div>
  )
}

export default OnlineShopping
