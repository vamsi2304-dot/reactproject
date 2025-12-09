import React from 'react'
import { useForm } from 'react-hook-form'

function Student() {
   const {register,handleSubmit,formState:{errors}}=useForm();
   function handle(){
    console.log("form submitted");
   }
  return (
    <div>
      <form onSubmit={handleSubmit(handle)}>
        <label><b>name:</b></label>
        <input type='text' {...register("student",{required:true})}/><br/>
        {errors.student && <p>this filed</p>}
         <label><b>id:</b></label>
        <input type='number' /><br/>
         <label><b>email:</b></label>
        <input type='email'/><br/>
         <label><b>address:</b></label>
        <input type='text'/><br/>
         <label><b>password:</b></label>
        <input type='password'/><b/>
        <button type='submit' >submit</button>
      </form>
    </div>
  )
}

export default Student
