import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { languages } from '../constants/constant'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { UNSAFE_getPatchRoutesOnNavigationFunction, useNavigate } from 'react-router-dom'

const Onboard = () => {
  const navigate=useNavigate();
   const API=import.meta.env.VITE_API_URL
  const {register,handleSubmit,reset,formState:{errors}}=useForm()
  const[avatar,setavatar]=useState("https://api.dicebear.com/9.x/avataaars/svg?seed=JohnDoe")

 
  const genrateavatar=()=>{
    const random=Math.floor((Math.random()*100)+1)
    setavatar(`https://api.dicebear.com/9.x/avataaars/svg?seed=${random}`)
  }
  const queryClient=useQueryClient()
  const {mutate,isPending,error}=useMutation({
    mutationFn:async(formdata)=>{
   const res=await axios.post(`${API}/user/onboard`,formdata,{withCredentials:true})
   console.log("response",res)
   return res;
    },
    onSuccess:(data)=>{
    queryClient.invalidateQueries({queryKey:["authUser"]})
    console.log("user onboarded",data.data)
    navigate("/")
    },
    onError:(err)=>{
      console.log("error occured",err.response?.data || err.message)
    }
  })
  const handleform=(formdata)=>{
    mutate(formdata)
  }

  return (
    <div className='w-screen h-screen flex items-center justify-center bg-green-900'>
      <div className='bg-black text-white w-80 md:w-150 p-7 rounded-lg md:p-10 flex flex-col items-center '>
        <div>
        <h1 className='text-green-500 text-xl font-bold tracking-tighter'>Complete Your Profile</h1>
        
        </div>
        <form onSubmit={handleSubmit(handleform)} className='flex flex-col'>
          <img src={avatar} className=' mx-auto mt-2 h-15 w-15 rounded-full bg-white'/>
          <input type='hidden' {...register("profilepic",{required:true})} value={avatar}/>
        <button onClick={genrateavatar} className='cursor-pointer w-37 bg-green-600 text-black px-4 py-1 rounded-full ml-10 mt-2 mb-5'>Generate avatar</button>
          <label className='font-bold tracking-tighter '>Full Name</label>
          <input className='px-4 py-1 rounded-full border md:w-120' type='text' placeholder='ali' {...register("fullname",{required:true})}/>
          <label className='font-bold tracking-tighter mt-2'>Bio</label>
          <input className='px-4 py-1 rounded-full border md:w-120' type='text' placeholder='this is section for your bio' {...register("bio",{required:true})}/>
          <div className='flex flex-col md:flex-row md:mt-6 md:mb-6 md:gap-3'>
            <div>
            <label className='block mb-1 font-bold tracking-tighter mt-2'>Native Language</label>
            <select className='px-4 py-1 border rounded-full w-60'
             {...register("nativelanguage",{required:true})}
            >
             
              <option className='px-4 mt-2'>
                Select native language
              </option>
              {languages.map((lang,i)=>(
                <option className='text-black' key={i} value={lang}>{lang}</option>
              ))}
            </select>
          </div>
           <div className='mt-2'>
            <label className='block mb-1 font-bold tracking-tighter'>Learning Language</label>
            <select className='px-4 py-1 border rounded-full w-60'
             {...register("learninglanguage",{required:true})}
            >
             
              <option className='text-sm tracking-tighter bg-black'>
                Select learning language
              </option>
              {languages.map(lang=>(
                <option className='text-black' key={lang.id} value={lang}>{lang}</option>
              ))}
            </select>
          </div>
          </div>
          <button className='w-50 mx-auto mt-4 px-4 py-1 bg-green-600 text-black rounded-full'>{isPending ? "Onboarding..." : "Complete Onboard"}</button>
        </form>
      </div>
    </div>
  )
}

export default Onboard
