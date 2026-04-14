"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const path = usePathname();

  const linkClass = (href) =>
    `block px-4 py-2 rounded-xl transition ${
      path === href
        ? "bg-indigo-600 text-white"
        : "text-gray-700 hover:bg-indigo-50"
    }`;

  return (
    <div className="w-64 bg-white shadow-lg p-5">
      <h2 className="text-xl font-bold mb-6 text-indigo-700">
        Admin Panel
      </h2>

      <nav className="space-y-2">
        <Link href="/dashboard" className={linkClass("/dashboard")}>
          Dashboard
        </Link>
        <Link href="/dashboard/employees" className={linkClass("/dashboard/employees")}>
          Employees
        </Link>
        <Link href="/dashboard/leave" className={linkClass("/dashboard/leave")}>
          Leave
        </Link>
      </nav>
    </div>
  );
}