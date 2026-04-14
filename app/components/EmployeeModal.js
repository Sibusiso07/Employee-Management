"use client";

import { useState } from "react";

export default function EmployeeModal({ onClose, onSuccess }) {
  const [form, setForm] = useState({
    employee_number: "",
    first_name: "",
    last_name: "",
    email: ""
  });

  const handleSubmit = async () => {
    await fetch("/api/employees", {
      method: "POST",
      body: JSON.stringify(form)
    });

    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl w-[500px] p-6">
        <h2 className="text-xl font-bold text-indigo-700 mb-4">
          Add Employee
        </h2>

        <div className="grid grid-cols-2 gap-4">
          <input
            className="border rounded-lg px-3 py-2"
            placeholder="Employee No"
            onChange={(e) =>
              setForm({ ...form, employee_number: e.target.value })
            }
          />
          <input
            className="border rounded-lg px-3 py-2"
            placeholder="Email"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            className="border rounded-lg px-3 py-2"
            placeholder="First Name"
            onChange={(e) =>
              setForm({ ...form, first_name: e.target.value })
            }
          />
          <input
            className="border rounded-lg px-3 py-2"
            placeholder="Last Name"
            onChange={(e) =>
              setForm({ ...form, last_name: e.target.value })
            }
          />
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-lg hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}