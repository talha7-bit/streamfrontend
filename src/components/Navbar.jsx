import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { Bell, Home, HomeIcon, LogOut, Menu, Navigation, User } from "lucide-react"
import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "react-toastify"

const Navbar = () => {
  const[notification,setnotification]=useState("")
  const navigate=useNavigate()

  const queryClient=useQueryClient()
   const API=import.meta.env.VITE_API_URL

const {mutate,isPending,error}=useMutation({
  mutationFn:async()=>{
    const res=await axios.post(`${API}/user/logout`,{},{withCredentials:true})
    console.log(res)
    return res.data;
  },
  onSuccess:(res)=>{
  queryClient.invalidateQueries({queryKey:["authUser"]})
  toast.success(res.message)
  navigate("/login")
  },
  onError:(err)=>{
    console.log("an error occured",err)
  }
})

const handleclick=()=>{
  mutate()
}

const {data:incomingrequest,isLoading}=useQuery({
    queryKey:["incoming"],
    queryFn:async()=>{
    try {
      const res=await axios.get(`${API}/friend/getincoming`,{withCredentials:true})
      console.log(res.data.data)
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
    console.log("len",len)
    }
    
  },[incomingrequest])
  


useEffect(()=>{
  const length=JSON.parse(localStorage.getItem("length"))
  setnotification(length)
  console.log("length",length)
  console.log("notification",notification)
  
},[incomingrequest])

  return (
    <div className="w-[300px] sm-w-[400px] md:w-[600px] lg:w-[1100px] h-10 shadow-lg fixed ml-10 md:ml-20 lg:ml-40">
      <div className="flex gap-4 items-center justify-between mr-1 mt-2 ">
       <div className="flex lg:hidden gap-2 ml-3">
        <Link to="/"><Home/></Link>
        <Link to="/friends"><User/></Link>
       </div>
       <div className="flex gap-3 ml-3 lg:mx-210">

         {notification ? (
        <div className="relative w-8 h-7 flex overflow-hidden">
        <h1 className="absolute right-1 bottom-2 text-red-700">{notification}</h1>
       <Link className="absolute top-0 left-0" to="/notification"><Bell/></Link>
       </div>
          ) : (
            <Link to="/notification"><Bell/></Link>
          )
         }
        <button className="cursor-pointer flex" onClick={handleclick}><LogOut/></button>
       </div>
      </div>
    </div>
  )
}

export default Navbar
