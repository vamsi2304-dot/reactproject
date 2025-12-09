import React, { useState } from 'react'

function Counter() {
    const[count,setcount]=useState(0)
  return (
    <div>
     <button onClick={()=>setcount(count+1)}>
        +
     </button>
     <p>{count}</p>
    </div>
  )
}
function child(){
    
}

export default Counter
  