import axios from 'axios'
import React, { useEffect, useState } from 'react'

function Fetch() {
const [user,setuser]=useState([])
useEffect(()=>{
    axios.get("https://jsonplaceholder.typicode.com/users").then((res)=>setuser(res.data)).catch((err)=>console.log(err))
},[]
)
  return (
    <div>
      <h1>user list</h1>
      {user.map((u)=>(
        <p key={u.id}>{u.name}</p>
      ))}
    </div>
  )
}
export default Fetch