import  { useState } from 'react'
import UserHeader from './components/UserHeader'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBackward, faEye, faXmark } from '@fortawesome/free-solid-svg-icons'
import { Link, useParams } from 'react-router-dom'
import { faCamera } from '@fortawesome/free-regular-svg-icons'
import Footer from '../components/Footer'
import { PaymentAPI, viewBookAPI } from '../API/allApi'
import { useEffect } from 'react'
import axiosInstance from '../API/axiosInstances'





function Viewbook() {
  const[showmodel,setshowmodel]=useState(false)
    const [modalstatus, setmodalstatus] = useState(false)
  const [book,setBook]=useState({})
 const {id}=useParams()
  useEffect(() => {
    getBookDetails()
  }, [])
  

  const getBookDetails=async()=>{
    const res=await viewBookAPI(id)
     console.log("ID:", id)
    console.log("Status:", res.status)
    console.log("Book details:", res.data)
    console.log(res);
    setBook(res.data)

  }
//  const makePayment = async () => {
//     const res = await PaymentAPI(id);
//     console.log(res);

//     if (res.status === 200) {
//         const { checkouturl } = res.data;
//         window.location.href = checkouturl;
//     }
// };
const makePayment = async () => {
    const res = await PaymentAPI(id);

    console.log("Payment response:", res);
    console.log("Checkout URL:", res.data?.checkouturl);

    if (res.status === 200 && res.data?.checkouturl) {
        window.location.href = res.data.checkouturl;
    }
};
  return (
    <>
      <UserHeader />

      <div className='m-5'>
        <div className='border p-5 shadow-lg border-gray-200 rounded-lg'>
          <div className='grid grid-cols-1 md:grid-cols-4 gap-5'>

            <div className='col-span-1 flex justify-center'>
              <img
                src={book?.imgUrl}
                alt="Book cover"
                className='w-80 h-auto object-cover rounded'
              />
            </div>

            <div className='col-span-3'>

              <div className='flex justify-between items-center'>
                <h1 className='text-xl font-bold'>{book?.title}</h1>

                <button onClick={() => setmodalstatus(true)}   className='text-gray-500'>
                  <FontAwesomeIcon icon={faEye} />
                </button>
                {
                  showmodel && (
                    <div className='fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4'>
                      <div className='bg-white  w-full max-w-5xl rounded-lg shadow-lg overflow-hidden'>
                        <div className='bg-black text-white px-5 py-3 flex justify-between items-center'>
                          <h2 className='font-semibold'>book images</h2>
                          <button className=' text-xl' onClick={()=>setshowmodel(false)}><FontAwesomeIcon icon={faXmark}/></button></div>
                        <div className='p-6'>
                          <p className='text-blue-600 mb-5'><FontAwesomeIcon icon={faCamera}/>camera click of the book in the hand of seller</p>
                          <img src='https://templates.mediamodifier.com/5db698f47c3dc9731647a4e9/fiction-novel-book-cover-template.jpg' alt='' className='w-64 h-80 object-cover rounded'/>'
                        </div>
                        </div>

                        
                      </div>
                  
                  )
                }
              </div>

              <p className='my-3 text-blue-700 font-bold'>{book?.author}</p>

              <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 my-8'>
                <p className='font-bold'>Publisher:{book?.publisher}</p>
                <p className='font-bold'>Language: {book?.language}</p>
                <p className='font-bold'>No. of pages: {book?.pages}</p>
                <p className='font-bold'>Seller: {book?.price}</p>
                <p className='font-bold'>ISBN: {book?.isbn}</p>
              </div>

              <div className='my-5'>
                <p className='text-lg leading-7 text-justify'>
                  {book?.abstract}
                </p>
              </div>

              <div className='flex justify-end gap-3 mt-8'>
                <Link to={'/all-books'}>
                  <button className='rounded px-4 py-2 bg-black text-white'>
                    <FontAwesomeIcon icon={faBackward} className='mr-2' />
                    Back
                  </button>
                </Link>

                <button className='rounded px-4 py-2 bg-green-700 text-white' onClick={makePayment}>
                  Buy @ {book?.discountPrice}
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
       {modalstatus &&
        <div className='relative z-10'>
          <div className='bg-gray-500/75 fixed inset-0'>
            <div className='flex items-center justify-center min-h-screen '>
              <div style={{ height: '450px', width: '700px' }} className='bg-white rounded-2xl'>

                {/* header */}

                <div className='bg-black fixes -10 text-white flex items-center justify-between p-2'>
                  <h1>Book Images</h1>
                  <button onClick={() => setmodalstatus(false)}><FontAwesomeIcon icon={faXmark} /></button>

                </div>
                {/* model body */}
               <div className='p-5'>
                <p className='text-blue-500'><FontAwesomeIcon icon={faCamera}/>Camera clicks of the book</p>
                <div className='flex my-4 flex-wrap'>
                  {/* duplicate image */}
                 {
                  book?.uploadImages?.map(img=>(
                     <img className='md:w-50 w-25 me-2' src={`${axiosInstance.defaults.baseURL}uploads/${img}`} alt="" />
                  ))
                 }

                </div>


               </div>
                
              </div>

            </div>
          </div>
        </div>
      }

      <Footer />
    </>
  )
}

export default Viewbook