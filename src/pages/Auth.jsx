import { faUser } from '@fortawesome/free-regular-svg-icons'
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import * as  Yup from 'yup'
import { registerAPI, loginAPI, GoogleLoginAPI } from '../api/allApi'
import { toast } from 'react-toastify'
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
import { routerContext } from '../contextAPI/RouterGuardContext'


function Auth({ insideRegister }) {
  const navigate = useNavigate()
  const [showpassword, setshowpassword] = useState(false)
  const { role, setRole, isAuthorized, setIsAuthorized } = useContext(routerContext)
  const formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      password: ""
    },

    validationSchema: Yup.object({
      username: insideRegister ? Yup.string().min(3, "Must be at least 3 characters").required("Required") : Yup.string(),
      email: Yup.string().email("Invalid email").required("Required"),
      password: Yup.string().required("Required")
    }),

    onSubmit: (values, { resetForm }) => {
      if (insideRegister) {
        console.log('register api');
        handleregister(values)

      }
      else {
        console.log('login api');
        handleLogin(values)

      }
      resetForm()
    }
  })
  const handleregister = async (userData) => {
    const res = await registerAPI(userData)
    console.log(res);
    if (res.status == 200) {
      toast.success("registration successfull please login")

    }
    else if (res.status == 409) {
      toast.warning(res.response)
    }
    navigate('/login')


  }
  const handleLogin = async (userData) => {
    const res = await loginAPI(userData)
    console.log(res);
    if (res && res.status == 200) {
      toast.success("login successfull")

      sessionStorage.setItem("user", JSON.stringify(res.data.user))
      sessionStorage.setItem("token", res.data.token)
      setIsAuthorized(true)
      setTimeout(() => {
        if (res.data.user.role == 'admin') {
          setRole('admin')
          navigate('/dashboard')
        }
        else {
          setRole('user')
          navigate('/')
        }
      }, 3000);
    }
    else {
      toast.error(res?.data || "Login failed")
    }


  }
  const handleGoogleLogin = async (credentialResponse) => {
    const { name, email, picture } = jwtDecode(credentialResponse.credential)
    console.log(name, email, picture);

    const res = await GoogleLoginAPI({ name, email, password: 'googlepassword', picture })
    // console.log(res);
    if (res.status == 200) {
      toast.success("login successfull")
      sessionStorage.setItem("user", JSON.stringify(res.data.user))
      sessionStorage.setItem("token", res.data.token)
      setTimeout(() => {
        if (res.data.user.role == 'admin') {
          navigate('/dashboard')
        }
        else {
          navigate('/')
        }
      }, 3000);
    }
    else {
      toast.error(res.response)
    }




  }
  return (
    <div className='w-full min-h-screen flex justify-center items-center flex col bg-[url(/backimg.jpeg)] bg-cover bg-center text-white'>

      <div className='p-10 w-150'>

        <div className='bg-black flex justify-center items-center flex-col text-white p-5 my-5 w-full'>
          <h1 className='text-3xl font-black text-center mb-3'>BOOK STORE</h1>
          <div style={{ height: '100px', width: '100px', borderRadius: '50%' }} className='border border-white mb-5  flex justify-center items-center'>
            <FontAwesomeIcon icon={faUser} className='text-3xl' />
          </div>
          <h1 className='text-2xl'>{insideRegister ? 'Register' : 'login'}</h1>
          <form onSubmit={formik.handleSubmit} action="" className='my-5'>
            {insideRegister &&
              <>
                <input name='username' value={formik.values.username} onChange={formik.handleChange} className='bg-white p-2 w-full rounded text-black placeholder:grey-500 my-2' type='text' placeholder='user name' />
                <div className='mb-3 text-yellow-400'>{formik.errors.username}</div>
              </>
            }
            <input name='email' value={formik.values.email} onChange={formik.handleChange} className='bg-white p-2 w-full rounded text-black placeholder:grey-500 my-2' type='text' placeholder='Email' />
            <div className='mb-3 text-yellow-400'>{formik.errors.email}</div>
            <div className='w-100 relative'>
              <input name='password' value={formik.values.password} onChange={formik.handleChange} className='bg-white p-2 w-full rounded text-black placeholder:grey-500 my-2' type={showpassword ? 'text' : 'password'} placeholder='Password' />
              {
                !showpassword ?
                  <FontAwesomeIcon onClick={() => setshowpassword(true)} icon={faEye} className='absolute right-5 top-5 text-gray-500' />
                  :
                  <FontAwesomeIcon onClick={() => setshowpassword(false)} icon={faEyeSlash} className='absolute right-5 top-5 text-gray-500' />
              }
            </div>
            <div className='mb-3 text-yellow-400'>{formik.errors.password}</div>
            {insideRegister ?
              <button type='submit' className='bg-green-700 p-2  text-white font-bold rounded p-2 w-full mt-2'>Register</button>
              :
              <button type='submit' className='bg-green-700 p-2  text-white font-bold rounded p-2 w-full mt-2'>Login</button>


            }
            <p>--------------------or----------------</p>
            <GoogleLogin
              onSuccess={credentialResponse => {
                console.log(credentialResponse);
                handleGoogleLogin(credentialResponse)
              }}
              onError={() => {
                console.log('Login Failed');
              }}
            />

          </form>
          {insideRegister ?
            <p>Are you already a user ?<Link className='text-blue-700' to={'/login'}>Login</Link></p>
            :
            <p>Don't have an account yet ?<Link className='text-blue-700' to={'/register'}>Register</Link></p>
          }
        </div>
      </div>


    </div>

  )
}

export default Auth