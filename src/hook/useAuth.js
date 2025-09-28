import axios from "axios"
import { useQuery } from "@tanstack/react-query"

const useAuth=()=>{
     const API=import.meta.env.VITE_API_URL
   try {
     const authuser=useQuery({queryKey:["authUser"],
         queryFn:async()=>{
             const res=await axios.get(`${API}/user/me`,{withCredentials:true})
             return res?.data;   
         },
         retry:false
     })
    return {authuser:authuser?.data,isLoading:authuser?.isLoading,onboarded:authuser?.data?.data?.isonboarded}
   } catch (error) {
    console.log("an error occured",error.message)
   }
    

}

export {useAuth}