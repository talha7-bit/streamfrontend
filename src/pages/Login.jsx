import { icons } from 'lucide-react';
import React from 'react'
import { flowerRose } from '@lucide/lab';
import {useForm} from "react-hook-form"
import { UserPlus } from 'lucide-react';
import pic from "../assets/Video call-bro.png"
import { Link, useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from "axios"
import { toast } from 'react-toastify';
const Login = () => {
   const navigate=useNavigate()
    const {register,handleSubmit,reset,formState:{errors}}=useForm()
    const queryClient=useQueryClient()
    const API=import.meta.env.VITE_API_URL
    
        const {mutate,isPending,error,isError,data}=useMutation({
          mutationFn:async(formdata)=>{
            const res=await axios.post(`${API}/user/login`,{
              username:formdata.username,
              email:formdata.email,
              password:formdata.password
            },{withCredentials:true})
            console.log(res)
            return res.data
          },
          onSuccess:(data)=>{
            queryClient.invalidateQueries({queryKey:["authUser"]})
            toast.success(data.message)
            navigate("/")
          },
          onError:(err)=>{
          console.log("an error occured",err)
          toast.error("an error occured")
          }
          })

        const handle=async(formdata)=>{
          //e.preventDefault();
          mutate(formdata)
        }
        
      
  return (
    <div className='h-screen w-screen bg-green-900 flex items-center justify-center'>
        <div className='flex items-center justify-center bg-gray-900 text-white p-10 md:mb-0 '>
         <div className='flex flex-col justify-center backdrop-blur shadow-lg border px-8 py-3 w-60 sm:w-70 md:w-100'>
        <h1 className='flex text-green-400 text-xl font-bold tracking-tighter'>Streamify</h1>
        <h3 className='font-semibold'>Login to account</h3>
        <h5 className='text-sm tracking-tighter'>Connect with people of your language across the world</h5>
        <form onSubmit={handleSubmit(handle)} className='flex flex-col justify-center mt-4'>
            <label className='text-md'>User Name</label>
            <input className='px-4 py-1 border rounded-full mt-2 w-40 md:w-80 lg:w-75' type='text' placeholder='ali khan' {...register("username",{required:true})}/>
            <label className='text-md'>Email</label>
            <input className='px-4 py-1 border rounded-full mt-2 w-40 md:w-80 lg:w-75' type='email' placeholder='ali@example.com' {...register("email",{required:true})}/>
            <label className='text-md'>Password</label>
            <input className='px-4 py-1 border rounded-full mt-2 w-40 md:w-80 lg:w-75' type='password' placeholder='1234' {...register("password",{required:true,minLength:{
              value:4,
              message:"password must be greater than 3"
            }})}/>
            {errors.password && (
              <p className='text-red-500 mt-2 text-sm tracking-tighter'>{errors.password.message}</p>
            )}
            <button type='submit' className='bg-green-400 rounded-full text-black w-40 md:w-80 lg:w-75 px-2 py-1 cursor-pointer mt-3'>{isPending ? "logging in" : "Login"}</button>
            {isError&&(
              <p className='text-red-500 mt-2 text-sm tracking-tighter'>{error.response?.data?.message }</p>
            )}
        </form>
        <div className='flex flex-col items-center justify-center mt-6'>
            <p className='text-sm'>Do not have an account</p>
        <Link to="/signup" className='text-sm text-blue-500 underline'>signup</Link>
        </div>
         </div>
         <div className='hidden lg:flex flex-col items-center justify-center w-100 h-110 md:h-105 bg-green-900 p-5 overflow-y-hidden'>
            <img src={pic} alt='pic'/>
            <h1 className='font-bold tracking-tighter text-white'>Create connection with people of your language</h1>
         </div>
        </div>
      
    </div>
  )
}

export default Login

