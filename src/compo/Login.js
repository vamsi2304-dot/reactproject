import { Link, Outlet } from "react-router-dom"

function Login(){
    return(
        <>
        <h1>i am from products</h1>
        <Link to="electric">electronics</Link>
        <Link to="mobile">  modiles</Link>
        
        <Outlet/>
        </>
    )
}
export default Login