import React from 'react'

const ShopingVCart = () => {
    const cart = [
 {id:1,item:"Shoes",qty:2,price:1500},
 {id:2,item:"Bag",qty:1,price:1200},
 {id:3,item:"Watch",qty:3,price:2500}
];
 let total=0
        let totalcartprice=0
  return (
    <div>
        
      {cart.map((val)=>
    {    total=val.qty*val.price
    totalcartprice=totalcartprice+total
        return(
        <div>
       
      <p key={val.id}>{val.item}-{total}</p>
       
      </div>
)    })}
    <h3>total cart value:{totalcartprice}</h3>
    </div>
  )
}

export default ShopingVCart
