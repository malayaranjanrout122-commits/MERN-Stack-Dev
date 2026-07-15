import React from 'react'

const StudentPercentage = () => {
    const result = [
 {name:"A",marks:450,total:500},
 {name:"B",marks:380,total:500},
 {name:"C",marks:250,total:500},
 {name:"D",marks:180,total:500}
];
let percentage=0
        let grade;
  return (
    <div>
      {result.map((val)=>{
        percentage=(val.marks/val.total)*100
        if(percentage>=90){
            grade="A+"
        }
        else if(percentage>=75){
            grade="A"
        }
        else if(percentage>=60){
            grade="B"
        }
        else if(percentage>=40){
            grade="C"
        }
        else{
            grade="fail"
        }
        
        return(
            <div>
                <p>
                    name: {val.name}-
                    percentage: {percentage}-
                    grade: {grade}
                    </p>
            </div>  
                  )
      })}
    </div>
  )
}

export default StudentPercentage
