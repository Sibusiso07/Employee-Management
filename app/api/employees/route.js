import { NextResponse } from "next/server";
import pool from "@/app/lib/db";

// GET all employees
export async function GET() {
  try {
    const result = await pool.query(`
      SELECT e.*, p.name as position, d.name as department
      FROM employees e
      LEFT JOIN positions p ON e.position_id = p.id
      LEFT JOIN departments d ON p.department_id = d.id
      WHERE e.deleted_at IS NULL
      ORDER BY e.created_at DESC
    `);

    return NextResponse.json(result.rows);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// CREATE employee
export async function POST(req) {
  try {
    const body = await req.json();

    const {
      employee_number,
      first_name,
      last_name,
      email,
      position_id
    } = body;

    const result = await pool.query(
      `INSERT INTO employees 
      (employee_number, first_name, last_name, email, position_id)
      VALUES ($1,$2,$3,$4,$5)
      RETURNING *`,
      [employee_number, first_name, last_name, email, position_id]
    );

    return NextResponse.json(result.rows[0]);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}