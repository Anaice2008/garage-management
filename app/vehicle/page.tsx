"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import Link from 'next/link';
import {useRouter} from 'next/navigation';
export default function Vehicle() {
  
  const [form, setform] = useState({ model: "", platenumber: "",cus_mng_name: "" });
  const [data, setdata] = useState([]);
  const [customers, setCustomers] = useState([]);
const router=useRouter()
  const fetchUsers = () => {
    axios.get("http://localhost:5000/retrieve")
      .then((res) => setdata(res.data))
      .catch((err) => console.error("Vehicle fetch error:", err));
  };

  
  const fetchCustomers = () => {
    axios.get("http://localhost:4000/users") 
      .then((res) =>{setCustomers(res.data)

      })
      .catch((err) =>{
         console.error("Customer fetch error:", err)});
  };

  const send = () => {
    
    if (!form.platenumber || !form.model || !form.cus_mng_name) 
      return alert("All fields including Customer are required");

    axios.post("http://localhost:5000/insert", form)
      .then(() => {
        
        fetchUsers();
        router.push('/service');
      })
      .catch(() => alert("Fail to insert"));
  };

  useEffect(() => { 
    fetchUsers(); 
    fetchCustomers();
      
     
  }, []);

  const del =(id:any)=>{
    axios.delete(`http://localhost:5000/delete/${id}`)
    .then((res)=>{
        alert("success delete")
        fetchUsers();
    })
    .catch((err)=>{
        alert("fail to delete")
    })
  }
  return (
   <>

      <div className="flex flex-col gap-3 ml-40 mt-80 p-6 bg-blue-800 
      rounded-lg max-w-sm text-center">
        <h2 className="text-white font-bold">Add New Vehicle</h2>
        
        <input 
          type="text"
          name="platenumber" 
          placeholder="Plate Number" 
             className="p-0.5 m-0.5 px-8 text-sm border border-gray-300 
            rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          onChange={(e) => setform({...form, [e.target.name]: e.target.value})} 
        />
        
        <input 
          type="text"
          name="model" 
          placeholder="Vehicle Model" 
             className="p-0.5 m-0.5 px-8 text-sm border border-gray-300 
            rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          onChange={(e) => setform({...form, [e.target.name]: e.target.value})} 
        />

        
        <select 
          name="customerId" 
          value={form.cus_mng_name}
          onChange={(e) => setform({...form, cus_mng_name: e.target.value})}
            className="p-0.5 m-0.5 px-8 text-sm border border-gray-300 
            rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option value="">Select Owner (Customer)</option>
         {customers.map((item:any) => (
            <option key={item.name} value={item.name}>{item.name}</option>
          ))} 
        </select>

 <Link href="/customer" className="text-gray-200 text-[15px] ml-[-150] mt-4
         hover:text-blue-300 underline  block"> ←Back to Customers</Link>

        <button onClick={send} className="bg-white p-2 rounded w-35 ml-50 text-gray-600 
        font-bold mt-[-40] hover:bg-gray-200  text-[15px]">
          Submit Vehicle
        </button>
      </div>
       <div className="p-10 ml-170 mt-[-510]">
      
     

      <table className=" border mb-40 ">
        <thead className="bg-gray-200 ">
          <tr>
            <th className="border p-2">PLATENUMBER</th>
            <th className="border p-2">MODEL</th>
             <th className="border p-2">OWNER</th>
            <th className="border p-2">ACTION</th>
          </tr>
        </thead>
        <tbody className=" bg-white">
          {data.map((items:any) => (
            <tr key={items.platenumber} className="text-center">
              <td className="border p-2">{items.platenumber}</td>
              <td className="border p-2">{items.model}</td>
               <td className="border p-2">{items.cus_mng_name}</td>
              
              <td > 
                <button className="bg-red-700 text-white border p-1  rounded"
                onClick={()=>del(items.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody> 
      </table>
      </div>
    </>
  );
}
