import React from 'react'
import { Link } from 'react-router-dom'

function PaymentFail() {
  return (
   
       <div className='container min-h-screen flex justify-center items-center'>
        <div className='md:grid grid-cols-2 px-20 justify-center items-center my-10'>
            <div>
                <h1 className='text-blue-500 md:text-4xl font-bold'>Sorry!!! Payment is Declined</h1>
                <p>We Appologise for the inconvinience caused and appreciate your visit to Bookstore</p>
                <Link to={'/all-books'} className='bg-blue-700 w-60 p-2 text-white font-bold'>Explore More Books...</Link>
            </div>
            <div className='flex  justify-center items-center'>
                <img src="https://i.pinimg.com/originals/9d/16/7e/9d167e72839894c971c90f60ab00d916.gif" alt="" />

            </div>

        </div>
      
    </div>
    
  )
}

export default PaymentFail
