import React, { useState } from 'react'
import  {Link} from "react-router-dom"
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

import './signup.css'


const Signup = () => {

    const [name,setname]=useState();
    const [email,setemail]=useState();
    const [password,setpassword]=useState();
    const navigate=useNavigate()





    const handleSubmit=(e)=>{
        e.preventDefault()
        // axios to post data

        axios.post('http://localhost:3001/register',{name,email,password})
        .then(result=>{console.log(result)
            navigate('/login')



        })

        .catch(err=>console.log(err))
    }


    return (
    <div className="signup-container">
        <h2 className="signup-title">Register</h2>

        <form onSubmit={handleSubmit} className="signup-form">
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
                  onChange={(e)=>setname(e.target.value)}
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
                  onChange={(e)=>setemail(e.target.value)}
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
                  onChange={(e)=>setpassword(e.target.value)}
                />
            </div>

            <button type="submit" className="signup-button">
                Register
            </button>
            <p className="signup-text">Already have an Account?</p>
        </form>
        <Link to="/login" className="signup-link">
            Login
        </Link>
    </div>
  )
}

export default Signup
