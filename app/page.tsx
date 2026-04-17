"use client"
import axios from "axios";
import React ,{useState} from "react";
import {useRouter} from "next/navigation"
// import BackgroundImage from '../public/gg.png'
export default function App (){
   
   const router=useRouter()
  const [email,setemail]=useState('');
  const[password,setpassword]=useState('');

    const handleLogin = (e:any) => {
    e.preventDefault();

    axios
      .post('http://localhost:2000/api/login', { email, password })
      .then((res) => {
        if (res.status === 200) {
          router.push('/customer');
        } else {
          alert('Login failed');
        }
      })
      .catch((err) => {
        console.error('Error during login:', err);
        alert('Something went wrong');
      });
  };

    return (
        <>
     
  <div className="bg-blue-700 w-[800px] h-[500px] ml-80 mt-20">


<div className="bg-[#e8f6fa] w-[650px]  rounded-md h-[350px] ml-20 mt-20 ">
    
  
    <div className="flex flex-row gap-4">
        
<div className="bg-blue-900 w-[320px] h-[350px] rounded-md    ">
      <p className="mt-40  text-white font-bold ml-13 text-[25px]">Hello,</p>
    <p className=" text-white font-bold ml-13 text-[25px] mt-[-15]"> Welcome!</p>
    <p className="mt-3 text-white text-[12px] ml-13">Your ertyuiopdfcvgbjhjnk fghjj</p>
        <p className=" text-white  ml-13 text-[12px]">wertsdfv fgfgbvcx wsedrffgvcx vcdsasx</p>
    <button className="text-blue-600 text-sm w-35 h-7 rounded-[18px] hover:bg-blue-300 ml-20 mt-5 bg-white">View more</button>

</div>


<div className="bg-[#d4f2fa]  w-[320px] h-[350px] rounded-md  flex flex-col gap-2   ">
<form onSubmit={handleLogin}>
<input type="email" name="email" placeholder="Email address"    onChange={(e) => setemail(e.target.value)} 
className="  text-sm  px-4 rounded text-black bg-white mt-10 ml-10 h-9 w-63 "/>
<input type="password" name="password" placeholder="password"onChange={(e)=>setpassword(e.target.value)} 
className="  text-sm px-4 rounded text-black mt-2  bg-white ml-10 h-9 w-63 "/>
 
 <div>
<p className="text-blue-900 ml-18 text-[12px] hover:text-blue-500">Remember me</p>
<p className="text-blue-900 ml-45   text-[12px] mt-[-18] hover:text-blue-500">Forgot password?</p>
<button className="  text-sm px-4 rounded text-blue-600 hover:bg-gray-200 font-bold bg-white  h-10 w-60 ml-10 mt-8 "
 type="submit">Login</button>

<p className="text-blue-900 text-center mt-10 ml-10  text-[12px]">Not a memember yet?</p>
<button className="  text-sm px-4 rounded text-white font-bold bg-blue-500  h-10 w-60 ml-10  ">sign up</button>


</div>
</form>
</div></div>

</div>

  </div>
      
        
        </>
    )
}
