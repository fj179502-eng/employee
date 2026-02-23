import pool from "../config/db.js";

export const createEmployee = async (req, res) => {
    try {
        const { emp_name, user_id, employee_code, department_id, postion, salary, join_date, status, phone, address } = req.body;
        // Log incoming data for debugging
        console.log("Adding Employee:", req.body);
        if (!emp_name || !user_id || !employee_code || !department_id || !postion || !salary || !join_date || !status || !phone || !address) {
            return res.status(402).json({ message: "All Fields are required" });
        }

        const result = await pool.query(
            `INSERT INTO employees (emp_name, user_id, employee_code, department_id, postion, salary, join_date, status, phone, address) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING *`,
            [emp_name, Number(user_id), employee_code, Number(department_id), postion, Number(salary), join_date, status, phone, address]
        );
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error("Database Error Detail:", err);
        return res.status(500).json({ message: "Database Error", error: err.message, detail: err.detail });
    }
}

export const updateEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const { emp_name, user_id, employee_code, department_id, postion, salary, join_date, status, phone, address } = req.body;

        if (!emp_name || !user_id || !employee_code || !department_id || !postion || !salary || !join_date || !status || !phone || !address) {
            return res.status(402).json({ message: "All Fields are required" });
        }
        const result = await pool.query(
            `UPDATE employees SET emp_name=$1, user_id=$2, employee_code=$3, department_id=$4, postion=$5, salary=$6, join_date=$7, status=$8, phone=$9, address=$10 WHERE emp_id=$11 RETURNING *`,
            [emp_name, Number(user_id), employee_code, Number(department_id), postion, Number(salary), join_date, status, phone, address, id]
        );
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error("Update Database Error:", err);
        return res.status(500).json({ message: "Database Error", error: err.message });
    }
}

export const getAllEmployee = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM employees`);
        return res.status(200).json(result.rows);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM employees WHERE emp_id=$1`, [id]);
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}


export const deleteEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM employees WHERE emp_id=$1 RETURNING *`, [id]);
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error", error: err.message });
    }
}