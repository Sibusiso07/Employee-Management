import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import pool from "@/lib/db";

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
  const client = await pool.connect();

  try {
    const body = await req.json();

    const {
      employee_number,
      first_name,
      last_name,
      dob,
      id_number,
      gender,
      nationality,
      phone,
      email,
      address,
      employment_date,
      position_id,
      status,

      // user fields
      create_user,
      username,
      password,
      role
    } = body;

    await client.query("BEGIN");

    // 1️⃣ INSERT EMPLOYEE
    const employeeRes = await client.query(
      `INSERT INTO employees (
        employee_number, first_name, last_name, dob, id_number,
        gender, nationality, phone, email, address,
        employment_date, position_id, status
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
      RETURNING *`,
      [
        employee_number,
        first_name,
        last_name,
        dob || null,
        id_number,
        gender,
        nationality,
        phone,
        email,
        address,
        employment_date || null,
        position_id || null,
        status || "active"
      ]
    );

    const employee = employeeRes.rows[0];

    // 2️⃣ CREATE USER (if needed)
    if (create_user) {
      if (!username || !password || !role) {
        throw new Error("Missing user credentials or role");
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const userRes = await client.query(
        `INSERT INTO users (employee_id, username, password_hash)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [employee.employee_id, username, hashedPassword]
      );

      const user = userRes.rows[0];

      // 3️⃣ ASSIGN ROLE
      const roleRes = await client.query(
        `SELECT id FROM roles WHERE name = $1`,
        [role]
      );

      if (roleRes.rows.length === 0) {
        throw new Error("Role not found");
      }

      const roleId = roleRes.rows[0].id;

      await client.query(
        `INSERT INTO user_roles (user_id, role_id)
         VALUES ($1, $2)`,
        [user.id, roleId]
      );
    }

    await client.query("COMMIT");

    return NextResponse.json(employee);

  } catch (err) {
    await client.query("ROLLBACK");
    console.error(err);

    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    );

  } finally {
    client.release();
  }
}