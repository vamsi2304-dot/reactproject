import React from 'react'
import Props2 from './Props2'

function Props1(props) {
  return (
    <div>
        <h1>I ma from props1</h1>
        <Props2 std2={props.std1}/>
    </div>
  )
}

export default Props1
