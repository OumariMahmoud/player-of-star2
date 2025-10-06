import React, { useState } from 'react'
import API from '../API'
import { useNavigate } from 'react-router-dom'
const LongIn = () => {
  const navigate = useNavigate()
  //her using hook useState with Email , Password and Error msg
  const [Email,SetEmail] = useState('')
  const [PassWord,SetPassWord] = useState('')
  const [Error,SetError] = useState('')
  //this is part to chek if email or Password is succuss
  // const navigate = useNavigate('/Home')
  const long = () => {
    //API is  metheds of cient-server 
    const req = API.LongIn(Email, PassWord).then((res)=>{
    
    if (res[0]) {
      console.log('long in successfully')
      SetError('')
      const UserData = {
        id : res[1],
        name : res[2],
        Email : Email,
        PassWord : PassWord
      }
      localStorage.setItem('UserData',JSON.stringify(UserData))
      navigate('/Home')

    } else {
      SetError('Login failed. Please contact support at support@example.com')
    }
    })
  }
  
  return (
    // this is form long in with html and css
    <div className="login-container">
      <h2>Login</h2>
      <div className="error">{Error}</div>
      <div className="login-form">
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" placeholder='Enter your Email her' value={Email} onChange={(e)=>SetEmail(e.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input type="password" id="password" value={PassWord} onChange={(e)=>SetPassWord(e.target.value)} name="password" required />
        </div>
        <button type="submit" onClick={()=>long()} className="login-btn">Login</button>
      </div>
    </div>
  )
}

export default LongIn