'use client';
import { useState } from "react";
import Link from "next/link";
import Custom from '../customer/page';
import Vehicle from "../vehicle/page";
import JobCardPage from'../service/page';

export default function DashboardPage() {
  const [selectedSection, setSelectedSection] = useState("customer");

  return (
    <div className="h-screen flex flex-col">
      <header className="bg-blue-800 text-white p-4 flex items-center justify-center">
        <h1 className="text-2xl font-bold">My Garage System</h1>
      </header>

      <div className="flex flex-1">
        <aside className="w-64 bg-gray-200 p-4">
          <nav className="flex flex-col space-y-2">
            <button
              onClick={() => setSelectedSection("customer")}
              className="p-2 rounded hover:bg-gray-300 text-left"
            >
              Customers
            </button>
            <button
              onClick={() => setSelectedSection("vehicle")}
              className="p-2 rounded hover:bg-gray-300 text-left"
            >
              Vehicles
            </button>
            <button
              onClick={() => setSelectedSection("service")}
              className="p-2 rounded hover:bg-gray-300 text-left"
            >
              Job Cards
            </button>

            {selectedSection === 'customer' && <Custom />}
            {selectedSection === 'service' && <JobCardPage/>}
            {selectedSection === 'vehicle' && <Vehicle />}
          </nav>
        </aside>
      </div>
    </div>
  );
}
