import { Link } from "react-router-dom"
import Data from "./Data.js"
import './Login.css'
function Users(){
    return(
        <>
          <h1> i am from user</h1>
          <div id="outer">
          {
            Data.map((item)=>(
              <div id="inner">
                <h1>{item.id}</h1>
                <p>{item.name}</p>
                <p>{item.username}</p>
                <p>{item.email}</p>
                <Link to={`/user/${item.id}`}> <button>knowmore</button></Link>
                </div>
            ))
          }
          </div>
          
        </>
    )
}
export default Users
