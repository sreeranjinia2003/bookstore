
import { faBook, faGear, faHome } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axiosInstance from '../../api/axiosInstances'

function SideBar() {
  const [name, setName] = useState("")
  const [adminDp, setAdminDp] = useState("")

  useEffect(() => {

    // Function to get admin details
    const getAdminDetails = () => {
      const admin = JSON.parse(sessionStorage.getItem("user"))

      if (admin) {
        setName(admin.username || "")
        setAdminDp(admin.picture || "")
      }
    }

    // Load details when component opens
    getAdminDetails()

    // Update details when profile is edited
    window.addEventListener("userUpdated", getAdminDetails)

    // Remove event listener
    return () => {
      window.removeEventListener("userUpdated", getAdminDetails)
    }

  }, [])

  return (
    <>
      <div className='flex items-center flex-col bg-blue-300 min-h-screen'>

        <img
          src={
            adminDp === ""
              ? '/userimg.jpg'
              : adminDp.startsWith("https://")
                ? adminDp
                : `${axiosInstance.defaults.baseURL}uploads/${adminDp}`
          }
          alt="Admin"
          style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            objectFit: 'cover'
          }}
          className='mt-10'
        />

        <h1 className='mt-4 text-black font-bold'>{name}</h1>

        <div className='mt-15'>

          <div className='mt-3'>
            <Link to={'/dashboard'} className='text-lg font-semibold text-black text-decoration-none'>
              <FontAwesomeIcon icon={faHome} /> Home
            </Link>
          </div>

          <div className='mt-3'>
            <Link to={'/resources'} className='text-lg font-semibold text-black text-decoration-none'>
              <FontAwesomeIcon icon={faBook} /> All Books
            </Link>
          </div>

          <div className='mt-3'>
            <Link to={'/settings'} className='text-lg font-semibold text-black text-decoration-none'>
              <FontAwesomeIcon icon={faGear} /> Settings
            </Link>
          </div>

        </div>
      </div>
    </>
  )
}

export default SideBar
