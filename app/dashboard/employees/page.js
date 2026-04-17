"use client";

import { useEffect, useState } from "react";
import EmployeeModal from "@/app/components/EmployeeModal";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [open, setOpen] = useState(false);

  const fetchEmployees = async () => {
    const res = await fetch("/api/employees");
    const data = await res.json();
    setEmployees(data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-indigo-700">Employees</h1>
        <button
          onClick={() => setOpen(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700"
        >
          Add Employee
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-indigo-50">
            <tr>
              <th className="p-3 text-left">Employee No</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          {/* <tbody>
            {employees.map((emp) => (
              <tr key={emp.employee_id} className="border-t hover:bg-gray-50">
                <td className="p-3">{emp.employee_number}</td>
                <td className="p-3">
                  {emp.first_name} {emp.last_name}
                </td>
                <td className="p-3">{emp.email}</td>
                <td className="p-3 text-center space-x-2">
                  <button className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600">
                    Edit
                  </button>
                  <button className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody> */}
        </table>
      </div>

      {/* MODAL */}
      {open && (
        <EmployeeModal
          onClose={() => setOpen(false)}
          onSuccess={fetchEmployees}
        />
      )}
    </div>
  );
}