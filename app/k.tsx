"use client";
import { useState, useEffect } from "react";
import axios from "axios";

export default function JobCardsPage() {
  const [jobCards, setJobCards] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [parts, setParts] = useState<any[]>([]);
  const [form, setForm] = useState({
    issue: "",
    assignedMechanism: "",
    status: "Pending",
    selectedService: "",
    selectedParts: [] as { id: number; quantity: number }[],
  });

  // Fetch job cards, services, and parts
  const fetchData = () => {
    axios.get("http://localhost:7000/job-cards").then(res => setJobCards(res.data));
    axios.get("http://localhost:7000/services").then(res => setServices(res.data));
    axios.get("http://localhost:7000/spare-parts").then(res => setParts(res.data));
  };

  useEffect(() => {
    fetchData();
  }, []);

  
  const addJobCard = () => {
    axios.post("http://localhost:7000/job-card", {
      issue: form.issue,
      assignedMechanism: form.assignedMechanism,
      status: form.status,
      serviceId: form.selectedService,
      parts: form.selectedParts,
    }).then(() => {
      setForm({ issue: "", assignedMechanism: "", status: "Pending", selectedService: "", selectedParts: [] });
      fetchData();
    });
  };

  const deleteJobCard = (id: number) => {
    axios.delete(`http://localhost:7000/job-card/${id}`).then(() => fetchData());
  };

  // Generate invoice
  const generateInvoice = (jobCardId: number) => {
    axios.post(`http://localhost:7000/invoice/${jobCardId}`, {
      serviceCost: 100, 
      partsCost: 50,
      paymentMethod: "Cash"
    }).then(res => {
      alert(`Invoice #${res.data.id} generated. Total: ${res.data.totalAmount}`);
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Garage Job Cards</h1>

      <div className="mb-6 border p-4 rounded">
        <input
          placeholder="Issue"
          value={form.issue}
          onChange={(e) => setForm({ ...form, issue: e.target.value })}
          className="border p-2 m-2"
        />
        <input
          placeholder="Assigned Mechanism"
          value={form.assignedMechanism}
          onChange={(e) => setForm({ ...form, assignedMechanism: e.target.value })}
          className="border p-2 m-2"
        />
        <select
          value={form.selectedService}
          onChange={(e) => setForm({ ...form, selectedService: e.target.value })}
          className="border p-2 m-2"
        >
          <option value="">Select Service</option>
          {services.map(s => (
            <option key={s.id} value={s.id}>{s.name} (${s.price})</option>
          ))}
        </select>

        <div className="m-2">
          <h3>Select Spare Parts:</h3>
          {parts.map(p => (
            <div key={p.id}>
              <label>{p.name} (${p.price}) Stock: {p.quantity}</label>
              <input
                type="number"
                min="0"
                placeholder="Qty"
                onChange={(e) => {
                  const qty = parseInt(e.target.value);
                  setForm({
                    ...form,
                    selectedParts: [...form.selectedParts.filter(sp => sp.id !== p.id), { id: p.id, quantity: qty }]
                  });
                }}
                className="border p-1 ml-2"
              />
            </div>
          ))}
        </div>

        <button onClick={addJobCard} className="bg-blue-500 text-white p-2 rounded mt-2">Add Job Card</button>
      </div>

      
      <table className="border w-full">
        <thead>
          <tr className="bg-gray-200">
            <th>ID</th>
            <th>Issue</th>
            <th>Mechanism</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {jobCards.map(card => (
            <tr key={card.id}>
              <td>{card.id}</td>
              <td>{card.issue}</td>
              <td>{card.assignedMechanism}</td>
              <td>{card.status}</td>
              <td>
                <button onClick={() => deleteJobCard(card.id)} className="bg-red-500 text-white p-1 rounded mr-2">Delete</button>
                <button onClick={() => generateInvoice(card.id)} className="bg-green-500 text-white p-1 rounded">Invoice</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}