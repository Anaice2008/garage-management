'use client';
import { useState, useEffect } from "react";
import axios from "axios";

export default function JobCardPage() {
  const [jobCards, setJobCards] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [parts, setParts] = useState<any[]>([]);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [form, setForm] = useState({
    issue: "",
    assignedMechanic: "",
    status: "Pending",
    selectedService: "",
    selectedPart: [] as { id: number; quantity: number }[],
    paymentMethod: "Cash",
    paymentStatus:"paid"   
  });

  const fetchData = () => {
    axios.get("http://localhost:3001/api/jobcards").then(res => setJobCards(res.data));
    axios.get("http://localhost:3001/services").then(res => setServices(res.data));
    axios.get("http://localhost:3001/spareparts").then(res => setParts(res.data));
    axios.get("http://localhost:3001/invoices").then(res => setInvoices(res.data));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addJobCard = async () => {
    try {
      const res = await axios.post("http://localhost:3001/jobcard", {
        issue: form.issue,
        assignedMechanic: form.assignedMechanic,
        status: form.status
      });
      const jobcardId = res.data.id;

      if (form.selectedService) {
        await axios.post("http://localhost:3001/jobcard_service", {
          jobcard_id: jobcardId,
          service_id: parseInt(form.selectedService)
        });
      }

      for (const p of form.selectedPart) {
        await axios.post("http://localhost:3001/jobcardpart", {
          quantityUsed: p.quantity,
          jobcard_id: jobcardId,
          spareParts_name: p.id
        });
      }

      setForm({ issue: "", assignedMechanic: "",paymentStatus:"", status: "Pending", selectedService: "", selectedPart: [], paymentMethod: "Cash" });
      fetchData();
    } catch (err: any) {
      console.error("Error creating job card:", err.response?.data || err.message);
      alert("Failed to create job card. Check backend logs.");
    }
  };

  const deleteJobCard = (id: number) => {
    axios.delete(`http://localhost:3001/jobcard/${id}`)
      .then(() => {
        alert("Delete success");
        fetchData();
      })
      .catch(err => console.error("Error deleting job card:", err));
  };

  const generateInvoice = (jobCard: any) => {
    const service = services.find(s => s.id === parseInt(jobCard.selectedService));
    const serviceCost = service ? service.price : 0;

    const partsCost = (jobCard.selectedPart || []).reduce((sum: number, p: any) => {
      const part = parts.find(sp => sp.id === p.id);
      return sum + (part ? part.price * p.quantity : 0);
    }, 0);

    axios.post(`http://localhost:3001/invoice/${jobCard.id}`, {
      serviceCost,
      partsCost,
      paymentMethod: form.paymentMethod,  
            paymentStatus: "Unpaid"             
        }).then(res => {
      alert(`Invoice #${res.data.id} generated. Total: ${res.data.totalAmount}`);
      fetchData();
    });
  };

  const markPaid = (id: number) => {
    axios.put(`http://localhost:3001/invoice/${id}/pay`).then(() => {
      alert("Invoice marked as Paid");
      fetchData();
    });
  };

  return (
    <div className="text-center bg-blue-800 mt-40 ml-40 max-w-md w-95 rounded-md h-[370px] flex flex-col">
      <h1 className="mt-1 text-gray-300 font-bold">Job Cards</h1>

      <input
        placeholder="Assigned Mechanic"
        value={form.assignedMechanic}
        onChange={(e) => setForm({ ...form, assignedMechanic: e.target.value })}
        className="p-2 m-2 border rounded-md"
      />

      <input
        placeholder="Issue"
        value={form.issue}
        onChange={(e) => setForm({ ...form, issue: e.target.value })}
        className="p-2 m-2 border rounded-md"
      />

      <select
        value={form.status}
        onChange={(e) => setForm({ ...form, status: e.target.value })}
        className="p-2 m-2 border rounded-md"
      >
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Done">Done</option>
      </select>

      <select
        value={form.selectedService}
        onChange={(e) => setForm({ ...form, selectedService: e.target.value })}
        className="p-2 m-2 border rounded-md"
      >
        <option value="">Select Service</option>
        {services.map((s) => (
          <option key={s.id} value={s.id}>{s.name} (${s.price})</option>
        ))}
      </select>

      <select
        value={form.paymentMethod}
        onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
        className="p-2 m-2 border rounded-md"
      >
        <option value="Cash">Cash</option>
        <option value="Mobile">Mobile</option>
      </select>

  <select
        value={form.paymentStatus}
        onChange={(e) => setForm({ ...form, paymentStatus: e.target.value })}
        className="p-2 m-2 border rounded-md"
      >
        <option value="paid">Paid</option>
        <option value="Unpaid">Un Paid</option>
      </select>
      <div>
        <h3>Select Spare Parts:</h3>
        {parts.map((p) => (
          <div key={p.id}>
            <label>{p.name} (${p.price}) Stock: {p.quantity}</label>
            <input
              type="number"
              min="0"
              placeholder="quantity"
              onChange={(e) => {
                const qty = parseInt(e.target.value);
                setForm({
                  ...form,
                  selectedPart: [
                    ...form.selectedPart.filter(sp => sp.id !== p.id),
                    { id: p.id, quantity: qty }
                  ]
                });
              }}
              className="p-1 m-2 border rounded-md"
            />
          </div>
        ))}
        <button onClick={addJobCard} className="bg-blue-500 text-white px-3 hover:bg-blue-300 py-1 rounded mt-2">Add Job Card</button>
      </div>

      <div className="ml-150 mt-[-300]">
        <table className="">
          <thead className="bg-gray-500 mt-[-120] ml-100">
            <tr>
              <th className="border p-2">ID</th>
              <th className="border p-2">Mechanic</th>
              <th className="border p-2">Issue</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Pay Use</th>
              <th className="border p-2">Service</th>
               
               
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {jobCards.map((job) => {
              const invoice = invoices.find(inv => inv.jobcard_id === job.id);
              return (
                <tr key={job.id} className="text-center">
                  <td className="border p-2">{job.id}</td>
                  <td className="border p-2">{job.assignedMechanic}</td>
                  <td className="border p-2">{job.issue}</td>
                  <td className="border p-2">{job.status}</td>
                   <td className="border p-2">{job.paymentMethod}</td>
                  <td className="border p-2">{job.selectedService || "N/A"}</td>
                  <td className="border p-2">
                    {!invoice ? (
                      <button
                        onClick={() => generateInvoice(job)}
                        className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                      >
                        Generate Invoice
                      </button>
                    ) : (
                      <div>
                        <p>Total: ${invoice.totalAmount}</p>
                        <p>Status: {invoice.paymentStatus}</p>
                        <p>Method: {invoice.paymentMethod}</p>
                        {invoice.paymentStatus === "Unpaid" && (
                          <button
                            onClick={() => markPaid(invoice.id)}
                            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 mt-1"
                          >
                            Mark Paid
                          </button>
                        )}
                      </div>
                    )}
                    <button
                      onClick={() => deleteJobCard(job.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 mt-1"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
