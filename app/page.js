import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white shadow-xl rounded-2xl p-10 text-center w-[400px]">
        <h1 className="text-3xl font-bold mb-4 text-indigo-700">
          Employee Management System
        </h1>

        <p className="text-gray-600 mb-6">
          Manage employees, leave, and operations in one place.
        </p>

        <div className="space-y-3">
          <Link
            href="/login"
            className="block w-full bg-indigo-600 text-white py-2 rounded-xl hover:bg-indigo-700 transition"
          >
            Login
          </Link>

          <Link
            href="/dashboard"
            className="block w-full border border-indigo-600 text-indigo-600 py-2 rounded-xl hover:bg-indigo-50 transition"
          >
            Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
