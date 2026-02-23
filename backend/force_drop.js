import pool from "./config/db.js";

async function forceDrop() {
    try {
        console.log("Attempting to drop employees_status_check...");
        await pool.query(`ALTER TABLE employees DROP CONSTRAINT IF EXISTS employees_status_check;`);

        const res = await pool.query(`
            SELECT conname 
            FROM pg_constraint 
            WHERE conrelid = 'employees'::regclass AND conname = 'employees_status_check';
        `);

        if (res.rows.length === 0) {
            console.log("SUCCESS: Constraint dropped.");
        } else {
            console.log("FAILURE: Constraint still exists!");
        }
        process.exit(0);
    } catch (err) {
        console.error("Error:", err);
        process.exit(1);
    }
}
forceDrop();
