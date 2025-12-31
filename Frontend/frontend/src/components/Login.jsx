import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import AuthService from '../services/AuthService';


function Login() 
{
  const [user,setUser] = useState({username:"",password:""});
  const [error,setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit=(e)=>{
      e.preventDefault();

      AuthService.login(user).then(res=>{
        if(res.data === true)
        {
            localStorage.setItem("logged","true");
            navigate("/");
        }
        else
        {
          setError("Invalid Username or Password");
        }
      })
  }

  return (
    <div className='mt-5 pt-5'>
        <div className='card p-5 w-50 offset-3'
        style={{ background: "rgba(255, 255, 255, 0.15)", backdropFilter: "blur(10px)", 
        WebkitBackdropFilter: "blur(10px)", border: "1px solid rgba(255, 255, 255, 0.3)", borderRadius: "15px" }}>

          <h3 className='text-center'> Login </h3>

          <form>
            <label>UserName:</label>
            <input type="text" className='form-control' 
            style={{ background:"rgba(255,255,255,0.2)", backdropFilter:"blur(8px)", 
            WebkitBackdropFilter:"blur(8px)", border:"1px solid rgba(255,255,255,0.4)", color:"#fff" }} autoComplete='off' 
            value={user.username} onChange={(e)=> setUser({...user,username:e.target.value})}/>


            <label>Password:</label>
            <input type="password" className='form-control' 
            style={{ background:"rgba(255,255,255,0.2)", backdropFilter:"blur(8px)", 
            WebkitBackdropFilter:"blur(8px)", border:"1px solid rgba(255,255,255,0.4)", color:"#fff" }} 
            value={user.password} onChange={(e)=> setUser({...user,password:e.target.value})}/>

            

            {error  && <small className="text-danger">{error}</small>}

            <button className='btn w-100 mt-4' 
            style={{ background:"rgba(0,123,255,0.3)", backdropFilter:"blur(6px)", WebkitBackdropFilter:"blur(6px)", border:"1px solid rgba(255,255,255,0.4)", color:"#fff", fontWeight:"600", transition:"0.3s", boxShadow:"0 0 10px rgba(0,123,255,0)" }} 
            onMouseEnter={e=>e.target.style.boxShadow="0 0 15px rgba(0,123,255,0.8)"} 
            onMouseLeave={e=>e.target.style.boxShadow="0 0 10px rgba(0,123,255,0)"} 
            onMouseDown={e=>e.target.style.boxShadow="0 0 25px rgba(0,123,255,1)"} 
            onMouseUp={e=>e.target.style.boxShadow="0 0 15px rgba(0,123,255,0.8)"} 
            onClick={handleSubmit}>
                   Login
            </button>

          </form>
        </div>
    </div>
  )
}

export default Login
