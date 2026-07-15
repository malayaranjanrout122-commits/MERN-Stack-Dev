import React from 'react'

const UserList = () => {
    let data=[
        {
            name:"malaya",
            email:"malaya@gmail.com",
            age:34
        },
         {
            name:"ranjan",
            email:"ranjan@gmail.com",
            age:32
        },
         {
            name:"rout",
            email:"rout@gmail.com",
            age:14
        },
      ];
  return (
    <div>
      {data.map(({name,email,age})=>{
        return(
            <div>
                <p>{name}</p>
                <p>{email}</p>
                <p>{age}</p>
            </div>
        )
      } )
      }
    </div>
  )
}

export default UserList
