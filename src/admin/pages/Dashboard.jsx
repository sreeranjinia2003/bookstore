
import React, { useState } from 'react'

import AdminHeader from '../components/AdminHeader'
import SideBar from '../components/SideBar'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faNoteSticky } from '@fortawesome/free-regular-svg-icons'
import { faUsers } from '@fortawesome/free-solid-svg-icons'

import {ResponsiveContainer, BarChart,Bar,XAxis,YAxis,CartesianGrid,Tooltip,Pie,PieChart, Legend} from 'recharts'

function Dashboard() {

  

  // Bar chart data
  const data = [
    { label: 'Jan', x: 40, y: 24 },
    { label: 'Feb', x: 30, y: 13 },
    { label: 'Mar', x: 20, y: 98 },
    { label: 'Apr', x: 27, y: 39 },
    { label: 'May', x: 18, y: 48 },
    { label: 'Jun', x: 23, y: 38 }
  ]

  // Pie chart data
  const data01 = [
    { name: 'Books', value: 400 },
    { name: 'Users', value: 300 },
    { name: 'Employees', value: 300 },
    { name: 'Others', value: 200 }
  ]

  const data02 = [
    { name: 'January', value: 100 },
    { name: 'February', value: 300 },
    { name: 'March', value: 100 },
    { name: 'April', value: 80 },
    { name: 'May', value: 40 },
    { name: 'June', value: 30 }
  ]

  return (
    <>
      <AdminHeader />

      <div className='grid grid-cols-4'>

        {/* Sidebar */}
        <div className="col-span-1 row-span-2">
          <SideBar />
        </div>

        {/* Main Dashboard Area */}
        <div className='col-span-3'>

          {/* Dashboard Cards */}
          <div className='grid grid-cols-3 gap-5 mx-5 my-5'>

            {/* Books */}
            <div className='bg-blue-800 h-20 rounded text-white'>
              <div className='flex justify-center items-center gap-3 h-full'>
                <FontAwesomeIcon className='text-5xl' icon={faNoteSticky} />
                <div>
                  <p>Books</p>
                  <p className='text-3xl font-bold'>100+</p>
                </div>
              </div>
            </div>

            {/* Users */}
            <div className='bg-green-800 h-20 rounded text-white'>
              <div className='flex justify-center items-center gap-3 h-full'>
                <FontAwesomeIcon className='text-5xl' icon={faUsers} />
                <div>
                  <p>Users</p>
                  <p className='text-3xl font-bold'>100+</p>
                </div>
              </div>
            </div>

            {/* Employees */}
            <div className='bg-yellow-500 h-20 rounded text-white'>
              <div className='flex justify-center items-center gap-3 h-full'>
                <FontAwesomeIcon className='text-5xl' icon={faUsers} />
                <div>
                  <p>Employees</p>
                  <p className='text-3xl font-bold'>100+</p>
                </div>
              </div>
            </div>

          </div>

          {/* Charts */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-5 mx-5 my-5'>

            {/* Bar Chart */}
            <div className='font-bold bg-white rounded shadow p-4'>
              Book Purchase Ratio

              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="label" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar fill='#8884d8' dataKey="x" name="Books" radius={[10, 10, 0, 0]} />
                  <Bar fill='#82ca9d' dataKey="y" name="Purchases" radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>

            </div>

            {/* Pie Chart */}
            <div className='font-bold bg-white rounded shadow p-4'>
              Growth Ratio - Yearly

              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={data01}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius="50%"
                    fill="#8884d8"
                    
                    stroke="white"
                    label
                  />

                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>

            </div>

          </div>

        </div>

      </div>
    </>
  )
}

export default Dashboard
