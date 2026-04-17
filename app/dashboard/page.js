import Navbar from "../components/Navbar";

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6 text-indigo-700">Dashboard</h1>

      <div className="grid grid-cols-3 gap-4 text-gray-800">
        <div className="bg-white p-5 rounded-2xl shadow border-l-4 border-indigo-500">
          Employees: 0
        </div>
        <div className="bg-white p-5 rounded-2xl shadow border-l-4 border-green-500">
          On Leave: 0
        </div>
        <div className="bg-white p-5 rounded-2xl shadow border-l-4 border-red-500">
          Disciplinary Cases: 0
        </div>
      </div>
    </div>
  );
}