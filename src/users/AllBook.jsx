import React, { useContext, useEffect, useState } from 'react'

import Footer from '../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import { allBookAPI } from '../API/allApi'
import { searchcontext } from '../contextAPI/ShareContext'
import UserHeader from './components/UserHeader'



function AllBooks() {
  const [listStatus, setListStatus] = useState(false)
  const [token, setToken] = useState("")
  const [books, setBooks] = useState([])
  const [dummybooks, setdummyBooks] = useState([])
  const [categoryList, setCategoryList] = useState([])
   const { searchKey, setSearchkey } = useContext(searchcontext)
  // console.log(searchKey);
  
  console.log(categoryList);
  
  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
    }
    allbooks()

  }, [searchKey])

  const allbooks = async () => {
    const res = await allBookAPI(searchKey)
    console.log(res);
    if (res.status == 200) {
      setBooks(res.data)
      setdummyBooks(res.data)
      const tempCategoryList=res.data.map(bk=>bk.category)
      console.log(tempCategoryList);
      setCategoryList([...new Set(tempCategoryList)])
      
      
    }
   


  }

  const filter=(cat)=>{
    if(cat!= 'all'){
      setBooks(dummybooks?.filter(bk=>bk.category==cat))
    }
    else{
      allbooks()
    }

  }

  return (
    <>
      {
        token ?
          <>
            <UserHeader />
            <div className='flex justify-center items-center flex-col my-5' >
              <h1 className='text-3xl font-bold'>COLLECTIONS</h1>
              <input value={searchKey} onChange={(e)=>setSearchkey(e.target.value)} type="text" className='p-2 border border-black rounded my-5 text-black  placeholder-gray-600' placeholder='search by title' />

            </div>
            <div className='md:grid grid-cols-5 p-5 md:px-10 gap-5'>
              <div className='col-span-1'>
                <div className='flex justify-between items-center'>
                  <h1 className='text-2xl font-semibold'>Filters</h1>
                  <button onClick={() => setListStatus(!listStatus)} className='text-2xl md:hidden'>
                    <FontAwesomeIcon icon={faBars} />
                  </button>
                </div>
                <div className={`mt-5 ${listStatus ? `block` : 'md:block hidden'}`}>
                 {
                  categoryList?.map(cat=>(
                    <div>
                    <input onClick={()=>filter(cat)} type="radio" name='filter' id={cat} />
                    <label className='ms-3' htmlFor={cat}>{cat}</label>
                 </div>
                  ))
                 }
                 <div>
                  <input onClick={()=>filter('all')} type="radio" name='filter' id='no-filter' />
                  <label className='ms-3' htmlFor="no-filter">No Filter</label>
                 </div>
                  
                </div>

              </div>
              <div className='col-span-4 md:mt-0 mt-10'>
                <div className='md:grid grid-cols-4 gap-5 '>

                  {
                    books.length > 0 ?
                      books.map(bk => (
                        <div hidden={bk.status=='pending' || bk?.status=='sold'}  className='border rounded shadow text-center  '>
                          <Link to={`/book/${bk?._id}/view`}>
                            <img  src={bk?.imgUrl} alt="" />
                          </Link>
                          <h4 className='text-center'>{bk?.author}</h4>
                          <h6 className='text-center'>{bk?.title}</h6>
                          <p className='text-center'>{bk?.price}</p>
                        </div>
                      ))
                      :
                      <p className='text-center'>No Books Found</p>
                  }


                </div>

              </div>

            </div>
          </>
          :
          <div className='w-full h-screen flex items-center justify-center flex-col'>
            <img src="https://cdn-icons-gif.flaticon.com/15164/15164857.gif" alt="" />
            <p>
              please <Link className='text-blue-600 underline' to={'/login'}>Login</Link>to explore more....
            </p>
          </div>
      }

      <Footer />

    </>
  )
}

export default AllBooks