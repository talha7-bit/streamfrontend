
import { BrowserRouter, Navigate, Route, Routes} from "react-router-dom"
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Onboard from './pages/Onboard'
import Chatpage from './pages/Chatpage.jsx'
import Call from './pages/Call'
import { useQuery } from '@tanstack/react-query'
import axios, {} from "axios"
import Pageloader from './pages/Pageloader'
import Layout from './components/Layout.jsx'
import { useAuth } from './hook/useAuth.js'
import Friends from './pages/Friends.jsx'
import Notification from './pages/Notification.jsx'
import "stream-chat-react/dist/css/v2/index.css"
//import "../src/style/chat.css"
import {ToastContainer} from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

function App() {

/*  const {data:authdata,isLoading}=useQuery({queryKey:["authUser"],
    queryFn:async()=>{
      
      try {
        const res=await axios.get("http://localhost:3000/api/user/me",{withCredentials:true})
        console.log(res.data)
        return res.data
      } catch (error) {
        console.log(error)
      }
    },
    
    retry:false,
  })

  const authuser=authdata?.data;
  console.log("consoled",authuser?.isonboarded)
 
  //console.log(isonboarded)*/
  const {authuser,isLoading,onboarded}=useAuth()
  if(isLoading) return <Pageloader/>
  return (
   <div>
   <ToastContainer 
   position="top-right"
   autoClose={2000}
   hideProgressBar={false}
   newestOnTop
   closeOnClick
   pauseOnHover
   theme="colored"
   />
    <BrowserRouter>
    <Routes>
      <Route path='/' element={authuser && onboarded ? <Layout showsidebar={true}><Home/></Layout> : <Navigate to={!authuser ? "/login" : "/onboard"}/>}/>
      <Route path='/friends' element={authuser && onboarded ? <Layout showsidebar={true}><Friends/></Layout> : <Navigate to={!authuser ? "/login" : "/onboard"}/>}/>
      <Route path='/notification' element={authuser && onboarded ? <Layout showsidebar={true}><Notification/></Layout> : <Navigate to={!authuser ? "/login" : "/onboard"}/>}/>

      <Route path="/login" element={<Login/>}/>
      <Route path="/signup" element={<Signup/>}/>
      <Route path="/onboard" element={(authuser && !onboarded) ? <Onboard/> : <Navigate to={onboarded ? "/" : "/login"}/>}/>
      <Route path="/chat/:id" element={authuser && onboarded ? <Layout><Chatpage/></Layout> : <Navigate to={authuser ? "/onboard" : "/login"}/>}/>
      <Route path="/call" element={authuser ? <Call/> : <Navigate to="/login"/>}/>
  
    </Routes>
    </BrowserRouter>
   </div>
  )
}

export default App
