import React from 'react'

const StdReport = () => {
  const students = [
  {id:1,name:"Rahul",marks:78},
  {id:2,name:"Priya",marks:45},
  {id:3,name:"Amit",marks:91},
  {id:4,name:"Riya",marks:33},
  {id:5,name:"Neha",marks:67}
];

    let pass=0
    let fail=0
  return (
    <div>
      {students.map((val)=>
      {
        if(val.marks>=50){
          pass++
        }
        else{
          fail++
        }
        return(
          <div>
            <p key={val.id}>
              {val.name}-{val.marks>=50?"pass":"fail"}
              </p>
          </div>
        )
      }
      )}
      <h3>total pass:{pass}</h3>
      <h3>total fail:{fail}</h3>
    </div>
  );
}

export default StdReport
