import React, { useMemo, useState } from 'react'


function Product() {
 const[count,setcount]=useState(2);
 const[coun,setcoun]=useState(3);
 let result=useMemo(()=>(
    count*coun
 ),[count,coun]);
    return(
        <>
        <button onClick={()=>{setcount(count+1)}}>+
        </button>
        <p>{count}</p>
        <button onClick={()=>{setcoun(coun+1)}}>+</button>
        <p>{coun}</p>
        <p><b>product=</b>{result}</p>
        </>)
}

export default Product
