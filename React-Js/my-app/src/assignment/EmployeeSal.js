import React from 'react'

const EmployeeSal = () => {
    const employees = [
 {id:1,name:"John",salary:25000},
 {id:2,name:"David",salary:42000},
 {id:3,name:"Sam",salary:38000},
 {id:4,name:"Alex",salary:52000}
];
  return (
    <div>
          <h3>after bonous ,everyone's salary</h3>
        {employees.map((val)=>{
            return(
                <div>
                  
                    <p key={val.id}>{val.name}-{val.salary>40000?val.salary+5000:val.salary+2000}</p>
                </div>
            )
        }
        )}
      
    </div>
  )
}

export default EmployeeSal
