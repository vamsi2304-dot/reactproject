import { Component } from "react";

class Errors extends Component{
    constructor(props){
        super(props)
        this.state={
            hasError:false
        }
    }
    static getDerivedStateFromError(error){
        return{hasError:true}
    }
    render(){
        if(this.state.hasError)
        {
            return <h1>
                "donot enter the name as ravi "
            </h1>
        }
        else{
            return <h1>{this.props.children}</h1>
        }
    }
}
export default Errors