import React from 'react'
import Data from './Data.js'
import { Link, useNavigate, useParams } from 'react-router-dom'

function More() {
    const {id}=useParams()
    const gate=useNavigate()
    function handel(){
        gate("/user")
    }
    const dat=Data.find((ite)=>ite.id===parseInt(id));
    if(dat==null){
        return<h1>user not define!!!</h1>
    }
  return (
    <div>
      <h1>i am knowmore page</h1>
      <p><b>ID:</b>{dat.id}</p>
      <p><b>Name:</b>{dat.name}</p>
      <p><b>Email:</b>{dat.email}</p>
      <p><b>Username:</b>{dat.username}</p>
      <p><b>Street:</b>{dat.address.street}</p>
      <p><b>Zipcode:</b>{dat.address.zipcode}</p>
      <button onClick={handel}>Back</button>
    </div>
  )
}

export default More
