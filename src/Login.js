import React, {useState} from 'react'
import './Login.css'
import Button from '@mui/material/Button';
import { auth,provider } from './firebase'
import { signInWithPopup } from 'firebase/auth'
import { useStateValue } from "./StateProvider.js"
import {actionTypes} from "./Reducer.js"

function Login() {
    const [state, dispatch] = useStateValue()
    const [user, setUser]=useState()

    const handleLogin=()=>{
    if (!user){
        signInWithPopup(auth, provider).then((result)=>{

            dispatch({
                type: actionTypes.SET_USER,
                user: result.user,
            })
            setUser(result.user)
        }); 
    }
    }
  return (
    <div className="login">
        <div className="login_logo">
            <img src="https://static.vecteezy.com/system/resources/previews/018/930/698/original/facebook-logo-facebook-icon-transparent-free-png.png" alr=""/>
            {/* <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Facebook_logo_(2023).svg/500px-Facebook_logo_(2023).svg.png" alt=""/> */}
        </div>
        <Button type="Submit" onClick={handleLogin}>
            Sign in
        </Button>
        
    </div>
  )
}

export default Login