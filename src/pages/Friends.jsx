import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'
import { Link } from 'react-router-dom'


const Friends = () => {
 const API=import.meta.env.VITE_API_URL
    

const {data:getfriends,isLoading:loadingfriends}=useQuery({
    queryKey:["friends"],
    queryFn:async()=>{
     try {
       const res=await axios.get(`${API}/friend/friends`,{withCredentials:true})
       console.log("data",res.data.data)
       console.log("friends",res.data.data.friends)
       return res.data
     } catch (error) {
      console.log("an error occred while fetching friends",error)
     }
    }
  })
  return (
    <div className='flex mt-15 border-b w-screen lg:w-[850px]'>
      <div className=''>
      <h1 className='text-green-600 font-bold text-xl tracking-tighter mx-15 md:mx-20 lg:mx-5'>Your Friends</h1>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-10 md:mx-20 mx-15 lg:mx-5'>
       {loadingfriends ? (
        <div>loading....</div>
       ) : 
        getfriends.data?.friends.length==0 ? (
          <div>No friend yet</div>
        ): 
        (
          getfriends.data?.friends.map((friend)=>(
            <div className='flex flex-col'>
            <div className='flex'>
              <img className='w-12 h-12' src={friend.profilepic}/>
              <h1 className='mt-2 font-bold text-sm'>{friend.fullname}</h1>
            </div>
          
            <div className='flex gap-1 mt-2'>
            <h1 className='flex gap-1 border px-4 bg-green-600 text-white rounded-full tracking-tighter text-sm'><p>Native</p>{friend.nativelanguage}</h1>
            <h1 className='flex gap-1 border rounded-full px-4 tracking-tighter text-sm'><p>Learning</p>{friend.learninglanguage}</h1>
            </div>
            
            <Link to={`/chat/${friend._id}`} className='px-4 mb-4 py-1 bg-green-600 rounded-full text-white mt-5 mx-auto'>Message</Link>
            </div>
            
        ))
      )
        
}
      </div>
    </div>
    </div>
  )
}

export default Friends
