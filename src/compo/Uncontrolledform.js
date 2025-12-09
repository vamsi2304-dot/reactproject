import React, { useRef, useState } from 'react'

function Uncontrolledform() {
    const reference=useRef();
    function handel(event){
        event.preventDefault()
        console.log(reference.current.value)
    }
  return (
    <div>
      <form>
        <label>name:</label>
        <input type='text' ref={reference} />
        <button onClick={handel}>submit</button>
      </form>
    </div>
  )
}

export default Uncontrolledform
