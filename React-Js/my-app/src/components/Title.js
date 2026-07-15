import React from 'react'

const Title = ({name,contactnumber,sclname,colname,rollno}) => {
  return (
   <>
   <div>
    <div>
      <div>
        <h1 style={{fontSize:50,color:"red"}}>{name}</h1>
      </div>
    </div>
    </div>
      <h1 style={{fontSize:50,color:"red"}}>{contactnumber}</h1>
        <h1 style={{fontSize:50,color:"red"}}>{sclname}</h1>
          <h1 style={{fontSize:50,color:"red"}}>{colname}</h1>
            <h1 style={{fontSize:50,color:"red"}}>{rollno}</h1>
    </>
  )
}

export default Title
