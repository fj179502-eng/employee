import pool from "../config/db.js";

export const addLeaveBalance = async (req, res) => {
    try {
        const { employee_id, year, sick_leave, vacation_leave, personal_leave } = req.body;
        if (!employee_id || !year || !sick_leave || !vacation_leave || !personal_leave) {
            return res.status(402).json("All Fields are required");
        }
        const result = await pool.query(`INSERT INTO leave_balances(employee_id,year,sick_leave,vacation_leave,personal_leave)VALUES($1,$2,$3,$4,$5)RETURNING *`, [employee_id, year, sick_leave, vacation_leave, personal_leave]);
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getAllLeaveBalance = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM leave_balances`);
        return res.status(200).json(result.rows);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getLeaveBalance = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM leave_balances WHERE balance_id=$1`, [id]);
        if (result.rows.length === 0) {
            return res.status(404).json("Leave Balance not found");
        }
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}


export const updateLeaveBalance = async (req, res) => {
    try {
        const { id } = req.params;
        const { employee_id, year, sick_leave, vacation_leave, personal_leave } = req.body;
        if (!employee_id || !year || !sick_leave || !vacation_leave || !personal_leave) {
            return res.status(402).json("All Fields are required");
        }
        const result = await pool.query(`UPDATE leave_balances SET employee_id=$1,year=$2,sick_leave=$3,vacation_leave=$4,personal_leave=$5 WHERE balance_id=$6 RETURNING *`, [employee_id, year, sick_leave, vacation_leave, personal_leave, id]);
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const deleteLeaveBalance = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM leave_balances WHERE balance_id=$1 RETURNING *`, [id]);
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}