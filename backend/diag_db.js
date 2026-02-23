import pool from "./config/db.js";

async function diag() {
    try {
        console.log("--- Users ---");
        const users = await pool.query("SELECT user_id, name, email, role FROM users");
        console.table(users.rows);

        console.log("--- Employees ---");
        const employees = await pool.query("SELECT emp_id, emp_name, user_id FROM employees");
        console.table(employees.rows);

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}
diag();
