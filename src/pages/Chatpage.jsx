import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useAuth } from '../hook/useAuth.js';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import {StreamChat} from 'stream-chat'
import {Channel,ChannelHeader,MessageList,MessageInput, EmojiIconLarge} from "stream-chat-react"
import { Chat } from 'stream-chat-react';
import { useRef } from 'react';



const Chatpage = () => {
  const[channel,setchannel]=useState(null);
  const[chatclient,setchatclient]=useState(null);
  const[loading,setloading]=useState(true);
  const {id}=useParams();
  const {authuser}=useAuth();
  const streamkey=import.meta.env.VITE_STREAM_API_KEY;
   const API=import.meta.env.VITE_API_URL
  
  const {data}=useQuery({
    queryKey:["token"],
    queryFn:async()=>{
   try {
     const res=await axios.get(`${API}/chat/token`,{withCredentials:true})
     console.log(res)
     return res.data;
   } catch (error) {
    console.log("an error occured while getting token",error)
   }
    },
    enabled:!!authuser
  })

  useEffect(()=>{
     
  const initchat=async()=>{
    try {
      console.log("initializing...")
     const client=StreamChat.getInstance(streamkey)
  
     
      await client.connectUser({
        id:authuser.data._id,
        name:authuser.data.fullname,
        image:authuser.data.profilepic
      },data.data)

      const channelid=[authuser.data._id,id].sort().join("-")

      const currchannel=client.channel("messaging",channelid,{
        members:[authuser.data._id,id]
      })

      await currchannel.watch()
      setchatclient(client)
      setchannel(currchannel)
      
    } catch (error) {
      console.log("an error occured while creating the chat",error)
    }finally{
    setloading(false)
    }
  }
  initchat()
  
  },[authuser,id,data])
  console.log("auth user",authuser)

  

  if(loading || !channel || !chatclient){
    return <div className='w-screen h-screen flex items-center justify-center'>Loading...</div>
  }
  return (
    <div className='w-[1200px] min-h-screen my-10 mx-40'>
      <Chat client={chatclient}
      >
        <Channel channel={channel}>
           <div className='flex flex-col w-[850px] h-screen max-w-7xl bg-white shadow-lg'>
            <window>
              <div className='flex flex-row items-center px-4 h-15 overflow-hidden text-white shadow-md'>
                <ChannelHeader Avatar={(props)=>(
                  <div className='flex flex-col text-green-600 mt-4'>
                   <div className='flex'>
                     <img src={props.image} className='w-10 h-10 rounded-full mr-3'/>
                    <h1 className='mt-1'>{props.name}</h1>
                   </div>
                   <h1></h1>
                  </div>
                )}/>
              </div>
              <div className='flex-1 overflow-y-auto px-2 py-4 h-[400px] flex items-center justify-center'>
                <MessageList/>
              </div>
             <div className='border-t p-2 flex'>
              
              <MessageInput/>

             </div>
            </window>
           </div>
        </Channel>
      </Chat>
    </div>
  )
}

export default Chatpage
