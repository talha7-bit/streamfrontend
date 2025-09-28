import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Friends from './Friends.jsx'
import { useAuth } from '../hook/useAuth.js'
import { toast } from 'react-toastify'
const Home = () => {
  const queryClient=useQueryClient()
  const[sendrequests,setsendrequests]=useState(new Set());
  const saved=JSON.parse(localStorage.getItem("sentrequests"))|| [];
   const API=import.meta.env.VITE_API_URL
  
  
  
  const {data:recommendeduser,isLoading:recommendedloading}=useQuery({
    queryKey:["recommended"],
    
      queryFn:async()=>{
        try {
          const res=await axios.get(`${API}/friend/`,{withCredentials:true})
          console.log(res)
          return res.data;
        
        } catch (error) {
          console.log("an error occured in recommended",error)
        }
    } 
      
  
  })

  const {data:outgoingrequests}=useQuery({
    queryKey:["outgoingrequest"],
    queryFn:async()=>{
      try {
        const res=await axios.get(`${API}/friend/getoutgoing`,{withCredentials:true})
        const users=res.data?.data;
        const ids=users.map(user=>user._id)
        console.log(res.data?.data)
        return res.data?.data;
      } catch (error) {
        console.log("an error occured at time of outgoing request",error)
      }
    }
  })

  const {mutate:sendrequest,isPending}=useMutation({
    mutationFn:async(userid)=>{
      try {
        const res=await axios.post(`${API}/friend/sendrequest/${userid}`,{},{withCredentials:true})
        toast.success(res.data.message)
        return res.data
      } catch (error) {
        console.log("an error occured while sending request",error)
        toast.success(error.response.data.message)
      }
    },
    onSuccess:()=>{
    queryClient.invalidateQueries({queryKey:["outgoingrequest"]})
    }
  })

  const handlesendrequest=(id)=>{
    sendrequest(id)
  }

  useEffect(()=>{
    try {
      const outgoingids=new Set()
      if(outgoingrequests && outgoingrequests.length>0){
        outgoingrequests.forEach(req=>{
          outgoingids.add(req.recepient._id)
        })
        setsendrequests(outgoingids)
      }
  
    } catch (error) {
      console.log("an error occured in useeffect",error)
    }
  },[outgoingrequests])
  
  return (
    <div className='flex flex-col w-screen lg:w-[850px]'>
      <Friends/>
      <h1 className='font-bold text-green-600 mt-10 w-screen ml-15 text-xl md:mx-20 tracking-tighter lg:ml-5'>Recommended Users</h1>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ml-15 gap-7 md:mx-20 lg:mx-5'>
       {recommendedloading ? (
        <div>loading....</div>
       ) : 
        recommendeduser.data?.length==0 ? (
          <div className='mt-5 ml-10'>No recommended user yet</div>
        ): 
        (
          recommendeduser.data?.map((friend)=>{
          const hasrequestsend=sendrequests.has(friend._id)
            return(
            <div className='flex flex-col px-4 py-8 md:mx-1' key={friend.id}>
           
            <div className='flex mx-5 mb-2'>
              <img className='w-12 h-12' src={friend.profilepic}/>
            <h1 className='font-bold text-sm mt-3'>{friend.fullname}</h1>
            </div>
            <div className='flex flex-col'>
            
            <div className='flex gap-2'>
            <h1 className='flex gap-1 items-center border text-sm text-white rounded-full bg-green-600 px-4 tracking-tighter'><p>native</p>{friend.nativelanguage}</h1>
            <h1 className='flex gap-1 items-center border text-sm rounded-full px-4 tracking-tighter'><p>learning</p>{friend.learninglanguage}</h1>
            </div>
          <button onClick={()=>handlesendrequest(friend._id)} className={`mx-15 px-4 py-1 rounded-full mt-5 w-40 ${hasrequestsend ? "bg-gray-400" : "bg-green-600 text-white hover:bg-green-600"}`}>
          {hasrequestsend ? "Request Send" : "Send Request"}</button>
            
            </div>
            
            </div>
            
        )})
      )
        
}
      </div>
    </div>
  )
}

export default Home
