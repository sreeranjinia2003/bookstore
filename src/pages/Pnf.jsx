import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { routerContext } from '../contextAPI/RouterGuardContext'


function pnf() {
  const {role}=useContext(routerContext)
  const navigate=useNavigate()
  const backtoHome=()=>{
    if(role=='admin'){
      navigate('/dashboard')
    }
    else{
      navigate('/')
    }

  }
  return (
    <div className='min-h-screen flex justify-center items-center flex-col'>
      <img className='w-50' src="https://i.pinimg.com/originals/11/dc/96/11dc96d2e4daca3ea8ff6aa41299b5e1.gif" alt="" />
      <p>Oh No!</p>
      <h3 className='text-2xl font-bold'>Look Like You're Lost </h3>
      <p>The Page You Are Looking For Is Not Available</p>
      <button onClick={backtoHome} className='bg-black mt-5 px-3  py-2 text-white'>Home</button>
      
    </div>
  )
}

export default pnf
