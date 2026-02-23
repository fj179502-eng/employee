import pool from "./config/db.js";

async function checkUsers() {
    try {
        const res = await pool.query(`
            SELECT column_name, data_type 
            FROM information_schema.columns 
            WHERE table_name = 'users'
            ORDER BY ordinal_position;
        `);
        console.log("Users Table Columns:");
        console.table(res.rows);
        process.exit(0);
    } catch (err) {
        console.error("Error checking users table:", err);
        process.exit(1);
    }
}

checkUsers();
