
import React, { useContext, useState, useEffect } from 'react'
import UserHeader from './components/UserHeader'
import Footer from '../components/Footer'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Link, useNavigate } from 'react-router-dom'
import { homeBookAPI } from '../api/allApi'
import { searchcontext } from '../contextAPI/ShareContext'
import { toast } from 'react-toastify'

function Home() {

  const [homeBooks, SetHomebooks] = useState([])
  const { searchKey, setSearchkey } = useContext(searchcontext)
  const navigate = useNavigate()

  useEffect(() => {
    homeBook()
  }, [])

  // Fetch home books
  const homeBook = async () => {
    const res = await homeBookAPI()
    console.log(res)

    if (res.status == 200) {
      SetHomebooks(res.data)
    }
  }

  // Search functionality
  const handleSearch = () => {

    if (!searchKey) {
      toast.warning("enter book title to search")
    }
    else if (!sessionStorage.getItem("token")) {
      toast.warning("please login")

      setTimeout(() => {
        navigate('/login')
      }, 2000)
    }
    else if (searchKey && sessionStorage.getItem("token")) {
      navigate('/all-books')
    }
    else {
      toast.error("something went wrong")
    }
  }

  return (
    <div>

      <UserHeader />

      {/* Landing Section */}

      <div
        style={{ height: '470px' }}
        className='w-full min-h-[470px] flex flex-col justify-center items-center bg-[url(/imglanding.avif)] bg-cover bg-center text-white'
      >

        <div
          style={{
            height: '470px',
            backgroundColor: 'rgb(0,0,0,0.4)'
          }}
          className='w-full flex justify-center items-center flex-col'
        >

          <h1
            className='text-5xl font-bold'
            style={{ fontFamily: 'Dancing Script' }}
          >
            Wonderful Gifts
          </h1>

          <p className='text-xl mt-5'>
            Give Your Family And Friends A Book
          </p>

          <div>

            <input
              onChange={(e) => setSearchkey(e.target.value)}
              value={searchKey}
              type="text"
              placeholder='Search Book'
              className='bg-white rounded-2xl w-80 py-2 mt-4 placeholder:text-gray-500 text-gray-600 placeholder:p-3'
            />

            <FontAwesomeIcon
              icon={faMagnifyingGlass}
              onClick={handleSearch}
              className='text-gray-500 cursor-pointer'
              style={{ marginLeft: '-40px' }}
            />

          </div>

        </div>

      </div>


      {/* New Arrivals Section */}

      <div className='p-5 flex flex-col items-center justify-center'>

        <h1 className='text-4xl font-bold'>
          NEW ARRIVALS
        </h1>

        <h1
          className='text-4xl mt-5'
          style={{ fontFamily: 'Dancing Script' }}
        >
          Explore Our Latest Collection
        </h1>


        {/* Display All Books Dynamically */}

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-5 w-full'>

          {homeBooks.map((book) => (

            <div
              key={book._id}
              className='border rounded shadow hover:shadow-lg overflow-hidden'
            >

              <img
                src={
                  book.imgUrl?.startsWith('http')
                    ? book.imgUrl
                    : `http://localhost:3000/uploads/${book.imgUrl}`
                }
                alt={book.title}
                className='w-full h-60 object-cover'
              />

              <div className='flex flex-col items-center justify-center p-3'>

                <h3 className='font-bold text-lg'>
                  {book.title}
                </h3>

                <h3 className='text-gray-600'>
                  {book.author}
                </h3>

                <h5 className='font-semibold mt-2'>
                  ₹{book.price}
                </h5>

              </div>

            </div>

          ))}

        </div>


        {/* Explore More Button */}

        <Link
          to={'/login'}
          className='flex items-center justify-center bg-blue-500 text-white rounded font-bold mx-3 mt-5 p-2 text-decoration-none'
        >
          Explore more
        </Link>


        {/* Testimonials Section */}

        <div className='flex justify-center items-center flex-col mt-5'>

          <h1 className='text-black font-bold'>
            TESTIMONIALS
          </h1>

          <p>
            See What Others Are Saying
          </p>

          <img
            src="/userimg.jpg"
            alt="User"
            style={{ height: '100px' }}
          />

          <h1>Name</h1>

          <p className='mx-5'>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
            Unde iste blanditiis officiis, maiores laudantium voluptatum
            quos animi nihil, officia, harum incidunt nulla ipsum.
            Laborum enim totam, voluptate aspernatur deleniti unde.
          </p>

        </div>

      </div>

      <Footer />

    </div>
  )
}

export default Home
