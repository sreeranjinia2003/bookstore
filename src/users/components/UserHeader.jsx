import { faFacebook, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faUser } from '@fortawesome/free-regular-svg-icons'
import { faBars } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext, useState } from 'react'
import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'


import axiosInstance from "../../api/axiosInstances";
import { routerContext } from '../../contextAPI/RouterGuardContext'




function UserHeader() {
    const [listStatus, setlistStatus] = useState(false)
    const { role, setRole, isAuthorized, setIsAuthorized } = useContext(routerContext)
    const [token, setToken] = useState('')
    const [userDP, setUserDp] = useState('')
    const navigate = useNavigate()
    console.log(token, userDP);
    const [togleDropdown, setTogleDropdown] = useState(false)

    // useEffect(() => {

    //     if (sessionStorage.getItem("token") && sessionStorage.getItem("user")) {
    //         setToken(sessionStorage.getItem("token"))
    //         const user = JSON.parse(sessionStorage.getItem("user"))
    //         setUserDp(user.picture)

    //     }
    // }, [])
    // useEffect(() => {
    //     console.log("Token:", sessionStorage.getItem("token"))
    //     console.log("User:", JSON.parse(sessionStorage.getItem("user")))

    //     if (sessionStorage.getItem("token") && sessionStorage.getItem("user")) {
    //         setToken(sessionStorage.getItem("token"))

    //         const user = JSON.parse(sessionStorage.getItem("user"))

    //         console.log("User picture:", user.picture)

    //         setUserDp(user.picture)
    //     }
    // }, [])
    useEffect(() => {

    const loadUser = () => {
        const token = sessionStorage.getItem("token")
        const storedUser = sessionStorage.getItem("user")

        if (token && storedUser) {
            const user = JSON.parse(storedUser)

            setToken(token)
            setUserDp(user.picture || "")
        }
    }

    loadUser()

    window.addEventListener("userUpdated", loadUser)

    return () => {
        window.removeEventListener("userUpdated", loadUser)
    }

}, [])
    const logout = () => {
        sessionStorage.clear()
        setToken("")
        setUserDp("")
        navigate('/')
        setIsAuthorized(false)
        setRole('')

    }

    return (
        <>
            <div className='grid grid-cols-3'>
                <div className='flex'>
                    {/* logo */}
                    <img width={'100px'} src="https://as2.ftcdn.net/jpg/02/11/07/81/1000_F_211078110_mttxEdu3gsSbMKajsy98E4M4E5RUCiuo.jpg" alt="" />
                    {/* heading */}
                    <h1 className='text-3xl font-bold ms-2 mt-4 md:hidden'>BOOK STORE</h1>
                    {/* medium size and above heading is hidden */}
                </div>
                <div className='md:flex items-center justify-center hidden'>
                    <h1 className='text-3xl ms-2 font-bold '>BOOK STORE</h1>

                </div>

                <div className='flex justify-end my-5'>
                    <FontAwesomeIcon icon={faInstagram} className='text-2xl' />
                    <FontAwesomeIcon icon={faTwitter} className='text-2xl' />
                    <FontAwesomeIcon icon={faFacebook} className='text-2xl' />
                    {/* link to login */}
                    {
                        !token ?
                            <Link to={'/login'}>
                                <button className='bg-black text-white font-bold mx-3 rounded hover:border hover:border-black hover:bg-white hover:text-black p-2'>
                                    <FontAwesomeIcon icon={faUser} /> Login
                                </button>
                            </Link>
                            :
                            <div className='relative'>
                                <button onClick={() => setTogleDropdown(!togleDropdown)}> 
                                    {/* <img className='ms-3'src={ userDP === ""? "https://as2.ftcdn.net/v2/jpg/05/89/93/27/1000_F_589932782_vQAEAZhHnq1QCGu5ikwrYaQD0Mmurm0N.jpg": userDP?.startsWith("https://lh3.googleusercontent.com")? userDP: `${axiosInstance.defaults.baseURL}/uploads/${userDP}` }alt=""style={{width: '50px',height: '50px',borderRadius: '50%'}} /> */}
                                    <img
    className="ms-3"
    src={
        !userDP
            ? "https://as2.ftcdn.net/v2/jpg/05/89/93/27/1000_F_589932782_vQAEAZhHnq1QCGu5ikwrYaQD0Mmurm0N.jpg"
            : userDP.startsWith("http")
                ? userDP
                : `${axiosInstance.defaults.baseURL}uploads/${userDP}`
    }
    onLoad={() => console.log("Profile image loaded successfully")}
    onError={(e) => console.log("Image loading failed:", e.target.src)}
    alt="Profile"
    style={{
        width: "50px",
        height: "50px",
        borderRadius: "50%",
        objectFit: "cover"
    }}
/>

                                </button>

                                {
                                togleDropdown &&
                                    <div className='py-5 px-10 rounded shadow-2xl absolute bg-white right-0'>
                                        <Link to={'/profile/2'}>Profile</Link>
                                        <button className='cursor-pointer my-1' onClick={logout}>Logout</button>
                                    </div>
                                }
                            </div>
                    }


                </div>

            </div>
            <nav className='w-full p-3 text-white bg-black'>

                <div className='flex items-center justify-between md:hidden'>
                    {/* menu icon & login*/}
                    <button onClick={() => setlistStatus(!listStatus)}><FontAwesomeIcon icon={faBars} /></button>
                    <Link to={'/login'} className='border border-black rounded px-3 py-3 ms-2'>Login</Link>
                </div>
                <ul className={listStatus ? "flex flex-col" : 'md:flex items-center justify-center hidden'}>
                    <Link className='font-bold me-3 md:mt-1 text-decoration-none text-white ' to={'/'}>HOME</Link>
                    <Link className='font-bold me-3 text-decoration-none text-white' to={'all-books'}>BOOKS</Link>
                    <Link className='font-bold me-3 text-decoration-none text-white' to={'/contact'}>CONTACT</Link>
                </ul>

            </nav>

        </>
    )
}

export default UserHeader
