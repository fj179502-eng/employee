import pool from "./config/db.js";

async function checkConstraints() {
    try {
        const res = await pool.query(`
            SELECT conname, pg_get_constraintdef(oid) 
            FROM pg_constraint 
            WHERE conrelid = 'employees'::regclass;
        `);
        console.log("Employees Table Constraints:");
        console.table(res.rows);
        process.exit(0);
    } catch (err) {
        console.error("Error checking constraints:", err);
        process.exit(1);
    }
}

checkConstraints();
