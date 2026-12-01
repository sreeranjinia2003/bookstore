import React from 'react'
import { Link } from 'react-router-dom'
import { verifyPaymentAPI } from "../API/allApi";
import { useEffect } from 'react'


function PaymentSuccess() {
    useEffect(() => {
       verifypayment()
    }, [])
    
    const verifypayment=async()=>{
       const sessionId=new URLSearchParams(window.location.search).get("session_id")
    //    console.log(sessionId);
    const result =await verifyPaymentAPI({sessionId})
       console.log(result);
       
    }
  return (
    <div className='container min-h-screen flex justify-center items-center'>
        <div className='md:grid grid-cols-2 px-20 justify-center items-center my-10'>
            <div>
                <h1 className='text-blue-500 md:text-4xl font-bold'>Congratulations</h1>
                <p>Thank You For Purchasing With Bookstore.Hope You Have a Good Time With Us</p>
                <Link to={'/all-books'} className='bg-blue-700 w-60 p-2 text-white font-bold'>Explore More Books...</Link>
            </div>
            <div className='flex  justify-center items-center'>
                <img src="https://i.pinimg.com/originals/90/13/f7/9013f7b5eb6db0f41f4fd51d989491e7.gif" alt="" />

            </div>

        </div>
      
    </div>
  )
}

export default PaymentSuccess
