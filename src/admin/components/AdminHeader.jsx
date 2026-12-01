import { faRightToBracket } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useContext } from 'react'

import { Link, useNavigate } from 'react-router-dom'
import { routerContext } from '../../contextAPI/RouterGuardContext'



function AdminHeader() {
  const navigate = useNavigate()
  const { role, setRole, isAuthorized, setIsAuthorized } = useContext(routerContext)

  const logout = () => {
    sessionStorage.clear()
    navigate('/')
    setIsAuthorized(false)
    setRole('')
  }
  return (
    <div>
      <div className='grid grid-cols-3'>
        <div className='flex'>
          {/* logo */}
          <img width={'100px'} src="https://as2.ftcdn.net/jpg/02/11/07/81/1000_F_211078110_mttxEdu3gsSbMKajsy98E4M4E5RUCiuo.jpg" alt="" />
          {/* heading */}
          <h1 className='text-3xl font-bold ms-2 mt-5 '>BOOK STORE</h1>
          {/* medium size and above heading is hidden */}
        </div>
        <div className='md:flex items-center justify-center hidden'>


        </div>
        <div className='flex justify-end my-5'>

          {/* link to login */}
          <button onClick={logout}className='bg-white text-black font-bold mx-3 rounded border border-black p-2'>
            <FontAwesomeIcon icon={faRightToBracket} /> Logout
          </button>

        </div>

      </div>
      <nav className='w-full p-3 text-white bg-black'>

        <marquee behavior="" direction="">welcome,admin You are all set  to manage and monitor the system.Let's get to work !</marquee>

      </nav>
    </div>
  )
}

export default AdminHeader
