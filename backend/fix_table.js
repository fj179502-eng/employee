import pool from "./config/db.js";

async function fixTable() {
    try {
        console.log("Altering emp_name column type to character varying...");
        await pool.query(`
            ALTER TABLE employees 
            ALTER COLUMN emp_name TYPE VARCHAR(255);
        `);
        console.log("Successfully updated emp_name to VARCHAR.");
        process.exit(0);
    } catch (err) {
        console.error("Error fixing table:", err);
        process.exit(1);
    }
}

fixTable();
