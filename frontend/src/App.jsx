import './styles/signup.css'

import { useState } from 'react'

import {
  FaEye,
  FaEyeSlash,
  FaUser,
  FaEnvelope,
  FaPhone
} from 'react-icons/fa'

import { motion } from 'framer-motion'

import toast, {
  Toaster
} from 'react-hot-toast'

import axios from 'axios'

function App(){

  const [fullName,setFullName] =
  useState('')

  const [username,setUsername] =
  useState('')

  const [email,setEmail] =
  useState('')

  const [phone,setPhone] =
  useState('')

  const [password,setPassword] =
  useState('')

  const [showPassword,setShowPassword] =
  useState(false)

  const [loading,setLoading] =
  useState(false)

  const validateForm = ()=>{

      if(
        !fullName ||
        !username ||
        !email ||
        !phone ||
        !password
      ){

          toast.error(
            'All fields are required'
          )

          return false
      }

      if(username.length < 5){

          toast.error(
            'Username minimum 5 characters'
          )

          return false
      }

      if(phone.length !== 10){

          toast.error(
            'Phone number must be 10 digits'
          )

          return false
      }

      if(password.length < 6){

          toast.error(
            'Password minimum 6 characters'
          )

          return false
      }

      return true
  }

 const handleSignup = async (e)=>{

    e.preventDefault()

    const valid = validateForm()

    if(!valid) return

    try{

        setLoading(true)

        const res = await axios.post(

            'https://signup-project-avgk.onrender.com/signup',

            {

                full_name:fullName,

                username,

                email,

                phone,

                password
            }
        )

        toast.success(
            res.data.message
        )

        // CLEAR FORM

        setFullName('')
        setUsername('')
        setEmail('')
        setPhone('')
        setPassword('')

    } catch(err){

        toast.error(

            err.response?.data?.message ||

            'Signup failed'
        )

    } finally{

        setLoading(false)
    }
}

  return(

    <>

      <Toaster position="top-right"/>

      <div className="container">

        <motion.div

          className="signup-box"

          initial={{
            opacity:0,
            y:50
          }}

          animate={{
            opacity:1,
            y:0
          }}

          transition={{
            duration:0.5
          }}
        >

          <h1>Create Account</h1>

          <form onSubmit={handleSignup}>

            <div className="input-group">

              <div className="input-wrapper">

                <FaUser/>

                <input
                  type="text"
                  placeholder="Full Name"

                  value={fullName}

                  onChange={(e)=>
                    setFullName(e.target.value)
                  }
                />

              </div>

            </div>

            <div className="input-group">

              <div className="input-wrapper">

                <FaUser/>

                <input
                  type="text"
                  placeholder="Username"

                  value={username}

                  onChange={(e)=>
                    setUsername(e.target.value)
                  }
                />

              </div>

            </div>

            <div className="input-group">

              <div className="input-wrapper">

                <FaEnvelope/>

                <input
                  type="email"
                  placeholder="Email"

                  value={email}

                  onChange={(e)=>
                    setEmail(e.target.value)
                  }
                />

              </div>

            </div>

            <div className="input-group">

              <div className="input-wrapper">

                <FaPhone/>

                <input
                  type="text"
                  placeholder="Phone Number"

                  value={phone}

                  onChange={(e)=>
                    setPhone(e.target.value)
                  }
                />

              </div>

            </div>

            <div className="input-group">

              <div className="password-box">

                <input

                  type={
                    showPassword ?
                    'text' :
                    'password'
                  }

                  placeholder="Password"

                  value={password}

                  onChange={(e)=>
                    setPassword(e.target.value)
                  }
                />

                <span

                  onClick={()=>
                    setShowPassword(
                      !showPassword
                    )
                  }
                >

                  {
                    showPassword ?

                    <FaEyeSlash/> :

                    <FaEye/>
                  }

                </span>

              </div>

              {
                password.length > 0 && (

                  <p className="password-strength"
                    style={{
                      marginTop:'10px',
                      fontSize:'14px',
                      color:
                      password.length < 6 ?
                      '#ffb3b3' :
                      '#b9ffb3'
                    }}
                  >

                    {
                      password.length < 6 ?

                      'Weak Password' :

                      'Strong Password'
                    }

                  </p>
                )
              }

            </div>

            <button

              className="signup-btn"

              disabled={loading}

              style={{
                opacity:loading ? 0.7 : 1
              }}
            >

              {
                loading ?

                'Creating Account...' :

                'Signup'
              }

            </button>

          </form>

          <div className="bottom-text">

            Already have an account?

            <span> Login</span>

          </div>

        </motion.div>

      </div>

    </>
  )
}

export default App