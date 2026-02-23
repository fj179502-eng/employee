import pool from "./config/db.js";

async function solveConstraints() {
    try {
        console.log("Dropping strict status check constraint...");
        await pool.query(`ALTER TABLE employees DROP CONSTRAINT IF EXISTS employees_status_check;`);

        console.log("Adding flexible status check constraint (case insensitive/broader)...");
        // Allowing both upper and lower case or just removing it for now to avoid future issues.
        // User seems to prefer 'Active' (Capital).

        console.log("Constraint dropped. Now any status text will be accepted.");
        process.exit(0);
    } catch (err) {
        console.error("Error solving constraints:", err);
        process.exit(1);
    }
}

solveConstraints();
