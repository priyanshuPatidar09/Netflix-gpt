import React, { use } from 'react'
import Header from "./Header"
import {useState} from 'react';
const Login = () => {
const [IsSignInForm,setIsSignInForm]=useState(true);
const toggleSignInForm=()=>{
  setIsSignInForm(!IsSignInForm)
}
  return (
    <div> 
      <Header/>
      <div className='bmg'>
      <img src="https://assets.nflxext.com/ffe/siteui/vlv3/29b665f6-0a62-4745-b9c2-f617fb7eadc6/web/IN-en-20251208-TRIFECTA-perspective_c78aea89-8f13-4e2c-ba7a-f9b40f53bf8c_large.jpg" />
    </div>
    <form className='frm'>
      <h1 className='sign'>
      {IsSignInForm ? "Sign In" : "Sign Up"}
      </h1>
      {!IsSignInForm && (
      <input className="form3" type="text" placeholder="Full Name"/>
      )}
      <input className="form1" type="text" placeholder="Email Address"/>
      <input className="form2" type="password" placeholder="Password"/>
      <button className='btn'>{IsSignInForm ? "Sign In" : "Sign Up"}</button>
      <p className='para'onClick={toggleSignInForm}>{IsSignInForm ? "Already Registered? SignIn Now" : "New to Netflix!    Sign Up Now"}</p>
    </form>
  </div>
  )
}

export default Login
