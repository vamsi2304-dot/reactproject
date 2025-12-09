import { Link } from "react-router-dom"
function Nav(){
    return(
        <div style={{width:"100%",height:"100px",border:"1px solid"}} >
            <Link to="/products">products</Link>
            <Link to="/user"> users</Link>
            
        </div>
    
    )
}
export default Nav