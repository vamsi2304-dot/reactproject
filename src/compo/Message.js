import React from 'react'

function Message(props) {

    if(props.name=='ravi'){
        throw new Error('this is error');
    }
    else {
        return('hello boy')
    }
}

export default Message
