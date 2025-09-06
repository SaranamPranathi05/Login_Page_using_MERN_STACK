import React, { useState } from 'react'
import  {Link} from "react-router-dom"
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

import './login.css';



const Login= () => {

    const [name,setname]=useState();
    const [email,setemail]=useState();
    const [password,setpassword]=useState();
    const navigate=useNavigate()





    const handleSubmit=(e)=>{
        e.preventDefault()
        // axios to post data

        axios.post('http://localhost:3001/login',{email,password})
        .then(result=>{console.log(result)
            if(result.data==="Success"){
                navigate('/home')
            }
            



        })

        .catch(err=>console.log(err))
    }


  return (
    <div className="login-container">
      <h2 className="login-title">
        Login
      </h2>

      <form className="login-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            <strong>Name</strong>
          </label>
          <input
            type="text"
            placeholder="Enter name"
            autoComplete="off"
            name="name"
            className="form-input"
            onChange={(e) => setname(e.target.value)}
          />

          <label htmlFor="email" className="form-label">
            <strong>Email</strong>
          </label>
          <input
            type="text"
            placeholder="Enter email"
            autoComplete="off"
            name="email"
            className="form-input"
            onChange={(e) => setemail(e.target.value)}
          />

          <label htmlFor="password" className="form-label">
            <strong>Password</strong>
          </label>
          <input
            type="password"
            placeholder="Enter password"
            autoComplete="off"
            name="password"
            className="form-input"
            onChange={(e) => setpassword(e.target.value)}
          />
        </div>

        <button type="submit" className="btn-submit">
          Register
        </button>
        <p className="login-text">Already have an Account?</p>
      </form>

      <Link to="/login" className="btn-link">
        Login
      </Link>
    </div>
  )
}

export default Login
