import pool from "./config/db.js";

async function checkTable() {
    try {
        const res = await pool.query(`
            SELECT column_name, data_type 
            FROM information_schema.columns 
            WHERE table_name = 'employees'
            ORDER BY ordinal_position;
        `);
        console.log("Employees Table Columns:");
        console.table(res.rows);
        process.exit(0);
    } catch (err) {
        console.error("Error checking table:", err);
        process.exit(1);
    }
}

checkTable();
