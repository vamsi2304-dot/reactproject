import React, { useContext } from 'react'
import {creat} from '../App'

function Props2() {
    let std2=useContext(creat)
  return (
    <div>
        <h1> i am from props2</h1>
        <p>{std2.name}</p>
        <p>{std2.age}</p>
        <p>{std2.mobile}</p>
    </div>
  )
}

export default Props2
