
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import './App.css'
import { faHeart } from '@fortawesome/free-regular-svg-icons'
import { Route, Routes } from 'react-router-dom'
import Profile from './users/Profile'
import Dashboard from './admin/pages/Dashboard'
import Settings from './admin/pages/Settings'
import AllBook from './users/AllBook'
import ViewBook from './users/ViewBook'
import Contact from './users/Contact'
import Resources from './admin/pages/Resources'
import PreLoader from './components/PreLoader'
import { useContext, useState } from 'react'
import Home from './users/Home'
import Auth from './pages/Auth'
import Pnf from './pages/Pnf'
import { ToastContainer, toast } from 'react-toastify';
import PaymentFail from './users/PaymentFail'
import PaymentSuccess from './users/PaymentSuccess'
import { routerContext } from './contextAPI/RouterGuardContext'


function App() {
  const [loading, setLoading] = useState(true)
  const { role, setRole, isAuthorized, setIsAuthorized } = useContext(routerContext)
  setTimeout(() => {
    setLoading(false)

  }, 2500);

  return (
    <>
      <ToastContainer
        position="top-center"
        autoClose={5000}

        newestOnTop={false}
        closeOnClick={false}

        theme="colored" />

      <Routes>
        <Route path='/' element={loading ? <PreLoader /> : <Home />} />
        <Route path='/register' element={<Auth insideRegister />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/all-books' element={<AllBook />} />
        <Route path='/contact' element={<Contact />} />
        {
          role == 'user' &&
          <>

            <Route path='/book/:id/view' element={<ViewBook />} />
            <Route path='/success' element={<PaymentSuccess />} />
            <Route path='/cancel' element={<PaymentFail />} />
            <Route path='/profile/:id' element={<Profile />} />
          </>}

        {
          role == 'admin' &&
          <>
            <Route path='/dashboard' element={<Dashboard />} />
            <Route path='/resources' element={<Resources />} />
            <Route path='/settings' element={<Settings />} />
          </>}

        <Route path='/*' element={<Pnf />} />
        {/* if not any of our path show page not found */}
      </Routes>



    </>
  )
}

export default App
