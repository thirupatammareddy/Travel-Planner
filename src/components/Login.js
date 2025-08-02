import React, { useState } from 'react'
import "./Login.css"
import { Navigate, useNavigate } from 'react-router-dom';
 
export default function Login(){
    const navigate=useNavigate();
    const [formData,setFormData] = useState({username:"",password:""});
    const handleChange = (e) => {
        setFormData({ ...formData,[e.target.name]:e.target.value});
    };

    const [name,setName] = useState("Hello");

    const [isLogin,setIsLogin] = useState(false);

    const defaultCredentials={
        username:"thiru",
        password:"12345"
    };

    const handleSubmit =(e) =>{
        e.preventDefault();
        if(
            formData.username === defaultCredentials.username &&
            formData.password === defaultCredentials.password
        ){
            setIsLogin(true);
            navigate("/Home")
        }else{
            setIsLogin(false);
        }
    };
   
    return(
        <>
          <div className="Login">
             <form>
                <h1>Login</h1>
                <label>Email:</label>
                <input type="text" name="username" value={formData.username} onChange={handleChange} required/>
                <br/>
                <label>Password:</label>
                <input type="password" name="password" value= {formData.password} onChange={handleChange} required/>
                <br/>
                <button type="submit" onClick={handleSubmit}>Login</button>
                <div>{isLogin ? <h1>Welcome admin</h1>: <h1>Please Login</h1>}</div>
             </form>
          </div>
        </>
    )
}