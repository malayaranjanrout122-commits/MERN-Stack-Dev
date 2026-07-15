import React from 'react'

const Productcalculator = () => {
    const products = [
 {id:1,name:"Laptop",price:60000},
 {id:2,name:"Phone",price:25000},
 {id:3,name:"Tablet",price:18000},
 {id:4,name:"TV",price:55000}
];
  return (
   <div>
    {products.map((val)=>
    {
        return(
            <div>
                <p key={val.id}>
                    {val.name}-{val.price>30000?val.price-(10/100*val.price):val.price}
                </p>
            </div>
        )
    })}
   </div>
  )
}

export default Productcalculator
