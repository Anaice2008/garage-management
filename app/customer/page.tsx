"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Custom() {
  const [form, setform] = useState({ name: "", phonenumber: "", address: "" });
  const [data, setdata] = useState([]);
  const [search,setsearch] = useState("")
  const router=useRouter();
  const send = () => {
    const { name, phonenumber, address } = form;
    if (!name || !phonenumber || !address) {
      alert("All fields are required");
      return;
    }
    axios.post("http://localhost:4000/insertuser", form)
      .then((res) => {
      
        fetchUsers();
        router.push("/vehicle")
      })
      .catch((err) => {
        alert("fail insert");
      });
  };

  

    const filteredData = data.filter((item: any) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.phonenumber.toString().includes(search) ||
    item.address.toLowerCase().includes(search.toLowerCase())
  );

  const fetchUsers = () => {
    axios.get("http://localhost:4000/users")
      .then((res) => {
        setdata(res.data);
      
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const remove = (name:any) =>{
    axios.delete(`http://localhost:4000/delete/${name}`)
    .then((res)=>{
      alert("delete success")
      fetchUsers();
    })
    .catch((err)=>{
      alert('delete fail')
    })
  }

  return (
    <>



      <div 
       className="flex flex-col gap-4 p-6 bg-blue-800 ml-10 rounded-lg max-w-sm mt-40 text-center">
        <div className="flex flex-col  gap-1">
          <input
            type="text"
            name="name"
            placeholder="Enter cust-name"
            onChange={(e)=>setform({...form,[e.target.name]:e.target.value})}
            className="p-0.5 m-0.5 px-8 border border-gray-300 rounded-md
             focus:ring-2 text-sm focus:ring-blue-500 bg-white "
          />
        </div>

        <div className="flex flex-col gap-1">
          <input
            type="number"
            name="phonenumber"
            placeholder="Enter your phone number"
            onChange={(e)=>setform({...form,[e.target.name]:e.target.value})}
            className="p-0.5 m-0.5 px-8 text-sm border border-gray-300 rounded-md
             focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          />
        </div>

        <div className="flex flex-col gap-1">
          <input
            type="text"
            name="address"
            placeholder="Enter your address"
            onChange={(e)=>setform({...form,[e.target.name]:e.target.value})}
            className="p-0.5 m-0.5 px-8 text-sm border border-gray-300 
            rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          />
      
          <button
            onClick={send} 
            className="text-sm p-0.5 m-0.5  border border-gray-300 rounded-md
             focus:outline-none focus:ring-2 focus:ring-blue-500 w-40 h-10 ml-30
              focus:bg-blue-800 ml-45 bg-white text-gray-500 font-bold mt-4 hover:bg-blue-200" >
          Create new customer</button>
       
  
   
        
        <input
          type="text"
          placeholder="👩🏿‍💼Search customer..."
          value={search}
          onChange={(e) => setsearch(e.target.value)}
          className="p-2 border border-gray-300 rounded-md font-bold w-40 text-sm   
          focus:ring-2 focus:ring-blue-500 bg-white mt-[-45]  text-gray-600"
        />
      </div>
       </div>

      <div className="mt-[-260]  ml-140">
        <table className="">
          <thead className=" bg-gray-500">
            <tr >
              <th className="border p-2">NAME</th>
              <th className="border p-2">PHONENUMBER</th>
              <th className="border p-2">ADDRESS</th>
              <th className="border p-2">ACTION</th>
            </tr>
          </thead>
          <tbody  className=" text-black bg-white  border-1">
      
  {filteredData.map((item: any) => (
    <tr   key={item.name}>
      <td className="border ">{item.name}</td>
      <td className="border ">{item.phonenumber}</td>
      <td className="border ">{item.address}</td>
      <td className="border "><button  onClick={()=>remove(item.name)}
       className="border p-2 bg-red-800 w-full rounded text-white">Delete</button></td>
    </tr>
  ))}
</tbody>
        </table>
      </div>
      
    </>
  
)}
