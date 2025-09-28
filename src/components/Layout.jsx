import React from 'react'
import Sidebar from './Sidebar.jsx'
import Navbar from './Navbar.jsx'
import { Home } from 'lucide-react'

const Layout = ({children,showsidebar=true}) => {
  return (
    <div className='min-h-screen overflow-hidden'>
      <div className='flex'>
     {showsidebar && <Sidebar className="w-64 h-screen flex-1 sticky top-0"/>}
      <div className='flex flex-col flex-1 md:mx-auto'>
        <div className=''>
      <Navbar />
      </div>
      <main className='flex-1 lg:mx-40 overflow-y-auto'>
        {children}
      </main>
      </div>
      </div>
    </div>
  )
}

export default Layout
