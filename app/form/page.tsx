'use client';

import React from 'react';
import {useState} from 'react';
import Image from 'next/image';
 export default function App(){

const[form,setform]=useState("");
const[hide,show]=useState("false");

const hidden =()=>{
  
}

const send =()=>{
    console.log(form);
}

    return(

        <>
         <Image src='/login2.png' alt='login' width={700} height={1000} className='ml-85 h-[650]'/> 

<div>

<form  className='bg-black/60 mt-[-450] h-[330] w-[300] ml-130  text-center flex flex-col gap-5 rounded-[12px]'>
     
     <div className='text-black h-15 rounded-t-[12px]  text-[16px] bg-[#13ad93]'>
     <h1 className='mt-5'>CUSTOMER LOGIN</h1>
     </div>
    <input type="email" name='email' placeholder='Email ID' className=" mt-4 text-gray-500  px-3 "/>
    <input type="password" name='password' placeholder='Password' className="text-gray-300"/>
     <p className='flex flex-row  text-gray-300 mt-2'>Remember me</p>
     <p className='ml-34 mt-[-45] text-gray-300  '>Forgot password?</p>


     <button onClick={send} className='text-white text-[11px] mt-5 bg-[#13ad93] h-10 w-20 ml-30 rounded-lg animation:spin'>LOGIN</button>
</form>
        </div>
        
        </>
    )
}