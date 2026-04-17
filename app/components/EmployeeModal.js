"use client";

import { useState } from "react";

export default function EmployeeModal({ onClose, onSuccess }) {
  const [form, setForm] = useState({
    employee_number: "",
    first_name: "",
    last_name: "",
    dob: "",
    id_number: "",
    gender: "",
    nationality: "",
    phone: "",
    email: "",
    address: "",
    employment_date: "",
    position_id: "",
    status: "active",
    // Optional user creation
    create_user: false,
    username: "",
    password: "",
    role: ""
  });

  const handleSubmit = async () => {
    await fetch("/api/employees", {
      method: "POST",
      body: JSON.stringify(form)
    });

    onSuccess();
    onClose();
  };

  const inputClass =
    "w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400";

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white text-gray-700 rounded-2xl shadow-xl w-[800px] max-h-[90vh] overflow-y-auto p-6">
        <h2 className="text-xl font-bold text-indigo-700 mb-4">
          Add Employee
        </h2>

        {/* PERSONAL INFO */}
        <h3 className="font-semibold mb-2">Personal Info</h3>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input className={inputClass} placeholder="Employee No"
            onChange={e => setForm({...form, employee_number: e.target.value})} />
          <input className={inputClass} placeholder="ID / Passport"
            onChange={e => setForm({...form, id_number: e.target.value})} />

          <input className={inputClass} placeholder="First Name"
            onChange={e => setForm({...form, first_name: e.target.value})} />
          <input className={inputClass} placeholder="Last Name"
            onChange={e => setForm({...form, last_name: e.target.value})} />

          <input type="date" className={inputClass}
            onChange={e => setForm({...form, dob: e.target.value})} />
          <input className={inputClass} placeholder="Gender"
            onChange={e => setForm({...form, gender: e.target.value})} />

          <input className={inputClass} placeholder="Nationality"
            onChange={e => setForm({...form, nationality: e.target.value})} />
          <input className={inputClass} placeholder="Phone"
            onChange={e => setForm({...form, phone: e.target.value})} />

          <input className="col-span-2 border rounded-lg px-3 py-2"
            placeholder="Email"
            onChange={e => setForm({...form, email: e.target.value})} />

          <input className="col-span-2 border rounded-lg px-3 py-2"
            placeholder="Address"
            onChange={e => setForm({...form, address: e.target.value})} />
        </div>

         {/* EMPLOYMENT */}
        <h3 className="font-semibold mb-2">Employment</h3>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input type="date" className={inputClass}
            onChange={e => setForm({...form, employment_date: e.target.value})} />

          <input className={inputClass} placeholder="Position ID"
            onChange={e => setForm({...form, position_id: e.target.value})} />

          <select className={inputClass}
            onChange={e => setForm({...form, status: e.target.value})}>
            <option value="active">Active</option>
            <option value="terminated">Terminated</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>

        {/* USER ACCOUNT */}
        <div className="mb-4">
          <label className="flex items-center gap-2">
            <input type="checkbox"
              onChange={e => setForm({...form, create_user: e.target.checked})} />
            Create User Account
          </label>
        </div>

        {form.create_user && (
          <div className="grid grid-cols-2 gap-4 mb-4">
            <input className={inputClass} placeholder="Username"
              onChange={e => setForm({...form, username: e.target.value})} />

            <input type="password" className={inputClass} placeholder="Password"
              onChange={e => setForm({...form, password: e.target.value})} />

            <select className={inputClass}
              onChange={e => setForm({...form, role: e.target.value})}>
              <option value="">Select Role</option>
              <option>Administrator</option>
              <option>IT Administrator</option>
              <option>Compliance</option>
              <option>Director</option>
            </select>
          </div>
        )}

        <div className="flex justify-end gap-3 mt-6">
          <button onClick={onClose}
            className="px-4 py-2 border rounded-lg hover:bg-gray-100">
            Cancel
          </button>
          <button onClick={handleSubmit}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}