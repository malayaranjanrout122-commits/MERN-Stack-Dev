import React from 'react'
import Usercard from '../components/Usercard'
import Greeting from '../components/Greeting'
import Title from '../components/Title'
const About = () => {
  return (
    <div>
      {/* <Greeting name=" rakesh"/> */}
      <Usercard name="name: rakesh"/>
      <Usercard age="age: 23"/>
      <Usercard city="city: bhubaneswar"/>
     
    </div>
  )
}

export default About
