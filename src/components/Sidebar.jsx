import React from 'react'
import { useAuth } from '../hook/useAuth.js'
import { Bell, HomeIcon, Menu, ShipWheel, User } from 'lucide-react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  const {authuser}=useAuth()
  return (
    <div className="flex flex-col gap-95 justify-between shadow-lg h-screen fixed">
      <div className='hidden lg:flex flex-col gap-95'>
        <div>
        <div className='flex gap-2 mt-10 mx-3 text-green-600'><ShipWheel className=''/><h1 className='text-xl font-bold tracking-tighter'>Streamify</h1></div>
      <Link to="/" className='flex gap-2 mt-7 font-semibold mb-1 mx-4'><HomeIcon className='w-5 h-5'/>Home</Link>
      <Link to="/friends" className='flex gap-2 mt-4 font-semibold mb-1 mx-4'><User className='w-5 h-5'/><h1>Friends</h1></Link>
      <Link to="/notification" className='flex gap-2 mt-4 font-semibold mb-1 mx-4'><Bell className='w-5 h-5'/>Notifications</Link>
      </div>
      <div className='flex mb-7 gap-2 mx-4'>
      <img src={authuser.data.profilepic} className='w-10 h-10 rounded-full'/>
      <h1 className='mt-2 text-xl font-semibold text-green-600'>{authuser.data.username}</h1>
      </div>
      </div>
     
        
      </div>  
  )
}

export default Sidebar
