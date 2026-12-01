import React, { useRef } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faLocationDot,
  faPhone,
  faEnvelope,
  faPaperPlane
} from '@fortawesome/free-solid-svg-icons'
import UserHeader from './components/UserHeader'
import Footer from '../components/Footer'
import emailjs from '@emailjs/browser';
import { toast } from 'react-toastify'


function Contact() {
  const form = useRef();
  const sendEmail = (e) => {
    e.preventDefault();

    const { name, email, title } = form.current
    if (name.value && email.value && title.value) {
      emailjs
        .sendForm(import.meta.env.VITE_SERVICE_ID, import.meta.env.VITE_TEMPLATE_ID, form.current, {
          publicKey: import.meta.env.VITE_PUBLIC_KEY,
        })
        .then(
          () => {
            console.log('SUCCESS!');
            toast.success("Thank You For Contacting With Us...Our Team Will Be Get Back To You!")
          },
          (error) => {
            console.log('FAILED...', error.text);
          },
        );

    }
    else {
      toast.warning("Fill The Form Compleately")
    }
  };



  return (
    <>
      <UserHeader />
      <section className="bg-white min-h-screen py-12 px-4 md:px-6">
        <div className="max-w-6xl mx-auto">

          <div className="text-center max-w-2xl mx-auto mb-10">
            <h1 className="text-2xl md:text-3xl font-bold text-black">
              Contacts
            </h1>
            <p className="text-sm md:text-base text-gray-500 mt-3 leading-relaxed">
              Have a question about a lost or found item, ownership claim, or account support? Reach out to our team and we will get back to you as soon as possible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

            <div className="flex items-center gap-4  p-5 ">
              <div className="w-11 h-11 rounded-full bg-gray-200 text-black flex items-center justify-center shrink-0">
                <FontAwesomeIcon icon={faLocationDot} className="text-base" />
              </div>
              <div className="text-sm text-gray-700 leading-snug">
                <p className="font-semibold text-black">FindIt Support Desk</p>
                <p className="text-gray-500 mt-0.5">Kozhikode, Kerala, India</p>
              </div>
            </div>

            <div className="flex items-center gap-4  p-5 ">
              <div className="w-11 h-11 rounded-full bg-gray-200 text-black flex items-center justify-center shrink-0">
                <FontAwesomeIcon icon={faPhone} className="text-base" />
              </div>
              <div className="text-sm text-gray-700">
                <p className="font-semibold text-black">Phone</p>
                <p className="text-gray-500 mt-0.5">+91 98765 43210</p>
              </div>
            </div>

            <div className="flex items-center gap-4  p-5 ">
              <div className="w-11 h-11 rounded-full bg-gray-200 text-black flex items-center justify-center shrink-0">
                <FontAwesomeIcon icon={faEnvelope} className="text-base" />
              </div>
              <div className="text-sm text-gray-700">
                <p className="font-semibold text-black">Email</p>
                <p className="text-gray-500 mt-0.5 break-all">support@findit.in</p>
              </div>
            </div>

          </div>


          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">

            <div className="bg-gray-200 border shadow p-3  rounded-2xl p-6 sm:p-8 flex flex-col justify-center">
              <h2 className="text-lg font-bold text-black text-center mb-6">
                Send me Message
              </h2>

              <form ref={form} onSubmit={sendEmail} className="space-y-4">
                <div>
                  <label className="sr-only" htmlFor="contact-name">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"

                    placeholder="Name"
                    className="w-full h-12 bg-white border border-slate-200 rounded-xl px-4 text-sm text-slate-800 placeholder:text-gray-400 outline-none transition-all focus:border-black focus:ring-2 focus:ring-black/15"
                  />
                </div>

                <div>
                  <label className="sr-only" htmlFor="contact-email">
                    Email ID
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"


                    placeholder="Email ID"
                    className="w-full h-12 bg-white border border-slate-200 rounded-xl px-4 text-sm text-slate-800 placeholder:text-gray-400 outline-none transition-all focus:border-black focus:ring-2 focus:ring-black/15"
                  />
                </div>

                <div>
                  <label className="sr-only" htmlFor="contact-message">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="title"
                    rows="4"


                    placeholder="Message"
                    className="w-full bg-white border border-slate-200 rounded-xl p-4 text-sm text-slate-800 placeholder:text-gray-400 outline-none transition-all focus:border-black focus:ring-2 focus:ring-black/15 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-12 bg-black hover:bg-[#102D4D] text-white text-sm font-semibold rounded-xl shadow-sm transition cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>Send</span>
                  <FontAwesomeIcon icon={faPaperPlane} className="text-xs text-white" />
                </button>
              </form>
            </div>

            <div className="">
              {/*   <iframe
                
                src="https://www.openstreetmap.org/export/embed.html?bbox=75.7300%2C11.2100%2C75.8300%2C11.2900&layer=mapnik"
                className="w-full h-full min-h-[320px] lg:min-h-full border-0"
                loading="lazy"
              /> */}
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15656.28648521901!2d75.99738595381403!3d11.182332973873281!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba648a50c16bccf%3A0xc027e0d91eab83d8!2sKizhisseri%2C%20Kerala%20673641!5e0!3m2!1sen!2sin!4v1784278998121!5m2!1sen!2sin" className="w-full h-full min-h-[320px] lg:min-h-full border-0" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>

            </div>

          </div>

        </div>
      </section>
      <Footer />
    </>
  )
}

export default Contact