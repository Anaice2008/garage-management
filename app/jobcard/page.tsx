 'use client';
 import { useState, useEffect } from "react";
 import axios from "axios";

 export default function Home() {
   const [jobCards, setJobCards] = useState([]);
   const [parts, setParts] = useState([]);
   const [Form, setForm] = useState({ issue: "", assignedMechanic: "",selectedService:"",
    status: "pending" , selectedPart:[] as {id:number ; quantity:number }[],});
   const[service,setservice] = useState([])
   const fetch =()=> {
     axios.get("http://localhost:7000/retrieve").then(res => setJobCards(res.data));
     axios.get("http://localhost:1000/services").then(res => setservice(res.data));
     axios.get("http://localhost:3001/sparePart").then(res => setParts(res.data));
     
  
   }

   useEffect  ( () =>{
 fetch();
   },[]);
 
 const generateInvoice = (jobCard_id: number) => {
    axios.post(`http://localhost:8000/invoice/${jobCard_id}`, {
      serviceCost: 100, 
       partsCost: 50,
       paymentMethod: "Cash"
     }).then(res => {
       alert(`Invoice #${res.data.id} generated. Total: ${res.data.totalAmount}`);
     });
   };


   

 const addJobCard = () => {
 axios.post("http://localhost:7000/jobcard", Form)
  .then(res => {
 
   setForm({ issue: "", assignedMechanic: "", status: "pending",selectedService:"",selectedPart:[],}); 
  fetch();
   })
  .catch(err => {
    console.error("Error adding job card:", err);
  });
 };

 
  const deleteJobCard = (id:any) => {
axios.delete(`http://localhost:7000/delete/${id}`)
    .then((res) => {
     alert('detete success')
    fetch();
  })
     .catch(err => {
       console.error("Error deleting job card:", err);
     });
 };

   return (
     <div className="text-center bg-blue-800 mt-40 ml-40 max-w-md w-95 rounded-md h-[200px] flex flex-col gap-">
    <h1 className="mt-1 text-gray-300 font-bold">Job Cards</h1>
     <input
      placeholder=" Add Issue"
    value={Form.issue}
     onChange={(e) => setForm({ ...Form, issue: e.target.value })}
        className="p-5 m-2 px-30 text-sm border border-gray-300 
         rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mt-3 bg-white"
   />
     <input
         placeholder="Assigned Mechanism"
         value={Form.assignedMechanic}
         onChange={(e) => setForm({ ...Form,assignedMechanic: e.target.value })}
          className="p-1 m-2 px-15 text-sm border border-gray-300 
             rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500  bg-white"
       />


       <select
         value={Form.status}
         onChange={(e) => setForm({ ...Form, status: e.target.value })}
               className=" px-30 text-sm border border-gray-300 
             rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500  bg-white" >
         <option value="Pending" >Pending</option>
         <option value="In Progress">In Progress</option>
         <option value="Done">Done</option>
       </select>

       <select
      value={Form.selectedService}
       onChange={(e) => setForm({...Form,selectedService: e.target.value})}
             className="p-1 m-2 px-30 text-sm border border-gray-300 
             rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500  bg-white">

        <option value="Oil Change">Oil Change</option>
         <option value="Brake repair">Brake repair</option>
          <option value="Engine check">Engine check</option>
     
        <option value="">Select Service</option>
           {service.map((s:any) => (
             <option key={s.id} value={s.id}>{s.name} (${s.price})</option>
           ))}
       </select>

   
         <div className="m-2">
         <h3>Select Spare Parts:</h3>
       {parts.map((p:any) => (
           <div key={p.id}>
            <label>{p.name} (${p.price}) Stock: {p.quantity}</label>
            <input
              type="number"
              min="0"
              placeholder="quantity"
              onChange={(e) => {
                const qty = parseInt(e.target.value);
                 setForm({
                   ...Form,
                   selectedPart: [
                     ...Form.selectedPart.filter(sp => sp.id !== p.id),
                     { id: p.id, quantity: qty }
                   ]
                 });
               }}
                className="p-1 m-2 px-30 text-sm border border-gray-300 
             rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500  bg-white"

             />
          </div>
        ))}
      </div>
   <button onClick={addJobCard}   
      className="text-sm p-0.5 m-0.5  border border-gray-300 rounded-md
              focus:outline-none focus:ring-2 focus:ring-blue-500 w-40 h- 
               focus:bg-blue-800 ml-25 bg-white text-gray-500 font-bold  hover:bg-blue-200"
               >Add Job Card</button>
               
               <div className="mt-[-260]  ml-140">
         <table>
           <thead className=" bg-gray-500">
             <tr >
               <th className="border p-2">ID</th>
               <th className="border p-2 text-[15px]">MECHANISM</th>
               <th className="border p-2">ISSUE</th>
              <th className="border p-2">STATUS</th>
               <th className="border p-2">ACTION</th>
             </tr>
           </thead>
           <tbody  className=" text-black bg-white  border-1">
             {jobCards.map((item: any) => (
     <tr  key={item.id}>
       <td className="border ">{item.id}</td>
        <td className="border ">{item.assignedMechanic}</td>
      <td className="border ">{item.issue}</td>
       <td className="border ">{item.status}</td>
       <td className="border "><button  onClick={()=>deleteJobCard(item.id)} className="border p-2 bg-red-800 w-full rounded text-white">Delete</button></td>
     <button onClick={() => generateInvoice(item.id)} className="bg-green-500 text-white p-1 rounded">Invoice</button>
  </tr>
   ))}
</tbody>       
 </table>
      </div>

          
      </div>
    );
  }

