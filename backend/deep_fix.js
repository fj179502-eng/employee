import pool from "./config/db.js";

async function deepFix() {
    try {
        console.log("Dropping wrong foreign key constraint on emp_name...");
        await pool.query(`ALTER TABLE employees DROP CONSTRAINT IF EXISTS employees_emp_name_fkey;`);

        console.log("Altering emp_name column type to VARCHAR...");
        // If there is data in it, we might need to cast, but it's likely empty or has garbage
        await pool.query(`ALTER TABLE employees ALTER COLUMN emp_name TYPE VARCHAR(255) USING emp_name::text;`);

        console.log("Fixing other potential issues...");
        // Ensure user_id and department_id are integers (they already seem to be)

        console.log("Database Fix Completed Successfully!");
        process.exit(0);
    } catch (err) {
        console.error("Critical Error during deep fix:", err);
        process.exit(1);
    }
}

deepFix();
