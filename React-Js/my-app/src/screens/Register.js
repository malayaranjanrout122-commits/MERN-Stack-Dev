import React from 'react'
let age=34
const email="malaya@gamil.com"
const Register = () => {
    if(age>18 && email==="malaya@gamil.com"){
    function handleRegister(event){
        event.preventDefault()//it handels the 
        alert("hello world")
    }
    return (
    <form>
      <input type="email" placeholder='enter email'></input>
      <button onClick={handleRegister}>Submit</button>
    </form>
    
  )
}
else{
    console.log("invalid")
}
}

export default Register
