import { useMutation, useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
const Notification = () => {
const navigate=useNavigate()
 const API=import.meta.env.VITE_API_URL
  const {data:incomingrequest,isLoading}=useQuery({
    queryKey:["incoming"],
    queryFn:async()=>{
    try {
      const res=await axios.get(`${API}/friend/getincoming`,{withCredentials:true})
      console.log("incomingrequest",res.data)
      return res.data;
    } catch (error) {
      console.log('an error occured while getting incoming requests',error)
    }
    }
  })

  useEffect(()=>{
    
    if(incomingrequest && Array.isArray(incomingrequest.data)){
      const len=incomingrequest.data?.length;
    localStorage.setItem("length",JSON.stringify(len))
  
    }
    
  },[incomingrequest])
  

  const {mutate,isPending}=useMutation({
    mutationFn:async(id)=>{
      const res=await axios.post(`${API}/friend/acceptrequest/${id}`,{},{withCredentials:true})
      console.log(res.data)
      return res
    },
    onSuccess:(res)=>{
      console.log("success",res)
      toast.success(res.data.message)
      if(incomingrequest.data.length>0){
        navigate("/friends")
      }
      
      
    },
    onError:(err)=>console.log("error occured",err)

  })
  const handleacceptrequest=(id)=>{
    mutate(id)
  }

  return (
    <div className='mt-15 w-screen lg:w-[850px] overflow-x-hidden'> 
      <div>
      <h1 className='font-bold text-green-600 mx-5 md:mx-20 lg:mx-3 tracking-tighter'>Friend Requests</h1>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-10 gap-3 mx-20 lg:mx-1'>
       {isLoading ? (
        <div>loading....</div>
       ) : 
        incomingrequest.data?.length==0 ? (
          <div className='mx-10'>No request yet</div>
        ): 
        (
          incomingrequest.data?.map((friend)=>{
            return(
            <div className='flex flex-col px-4 py-8' key={friend.id}>
           
            <div className='flex mx-5 mb-2'>
              <img className='w-12 h-12' src={friend.sender.profilepic}/>
            <h1 className='font-bold text-xl mt-3'>{friend.sender.fullname}</h1>
            </div>
            <div className='flex flex-col'>
            
            <div className='flex gap-1'>
            <h1 className='flex gap-1 items-center border text-white rounded-full px-4 bg-green-600 tracking-tighter text-sm'><p>native</p>{friend.sender.nativelanguage}</h1>
            <h1 className='flex gap-1 items-center border rounded-full px-4 tracking-tighter text-sm'><p>learning</p>{friend.sender.learninglanguage}</h1>
            </div>
           <button onClick={()=>handleacceptrequest(friend.sender._id)} className='w-50 mt-5 bg-green-600 text-white px-4 py-1 rounded-full cursor-pointer mx-10'>Accept Request</button>
            </div>
            
            </div>
            
        )})
      )
        
}
      </div>
    </div>
    </div>
  )
}

export default Notification
