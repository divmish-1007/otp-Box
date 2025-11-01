import { useState } from 'react'
import './App.css'
import { Otp } from './components/otp'
import myIcon from './assets/webinar.svg';

// Always use mb for gving the space to the bottom of any element you want, rather than using py.

function App() {

  return (
    // pt uses to create the gap/padding from top
    <div className='flex flex-col items-center bg-blue-700 h-screen pt-12'>

      {/* mb used to create space below the logo */}
      <div className='flex py-5 items-center mb-14'>

        <img src={myIcon} alt="Icon Image" className='h-12 w-12' />

        <div className='text-xl mx-4 my-2'>
          <span className='text-green-400'>Webinar</span>
          <span className='text-white'>.gg</span>
        </div>

      </div>

      <div className='text-white text-xl font-bold mb-14'>
        Check You Email for A code
      </div>

      <div className='text-blue-200 mb-3'>
        Please enter code sent yo you email id divakarmishra1411@gmail.com
      </div>

      <div className='flex flex-col items-center'>
        <Otp number={6} />

      </div>

      <div className='text-blue-200 -mt-5'>
        Can't find the email? Click <a href='/' className='underline text-white'>here</a> to respond
      </div>

    </div>
  )
}

export default App
