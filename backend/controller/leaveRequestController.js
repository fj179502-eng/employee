import pool from "../config/db.js";

export const addLeaveRequest = async (req, res) => {
    try {
        const { employee_id, leave_type, start_date, end_date, days, reason, status, approved_at } = req.body;
        if (!employee_id || !leave_type || !start_date || !end_date || !days || !reason || !status) {
            return res.status(402).json("All fields are required");
        }
        const result = await pool.query(`INSERT INTO leave_requests(employee_id,leave_type,start_date,end_date,days,reason,status,approved_at) VALUES($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`, [employee_id, leave_type, start_date, end_date, days, reason, status, approved_at || null]);
        return res.status(200).json(result.rows[0])
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getAllLeaveRequest = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM leave_requests`);
        return res.status(200).json(result.rows)
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getLeaveRequest = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM leave_requests WHERE req_id=$1`, [id]);
        return res.status(200).json(result.rows[0])
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const updateLeaveRequest = async (req, res) => {
    try {
        const { id } = req.params;
        const { employee_id, leave_type, start_date, end_date, days, reason, status, approved_at } = req.body;
        if (!employee_id || !leave_type || !start_date || !end_date || !days || !reason || !status) {
            return res.status(402).json("All fields are required");
        }
        const result = await pool.query(`UPDATE leave_requests set employee_id=$1,leave_type=$2,start_date=$3,end_date=$4,days=$5,reason=$6,status=$7,approved_at=$8 WHERE req_id=$9 RETURNING *`, [employee_id, leave_type, start_date, end_date, days, reason, status, approved_at || null, id]);
        return res.status(200).json(result.rows[0])
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }

}

export const deleteLeaveRequest = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM leave_requests WHERE req_id=$1 RETURNING *`, [id]);
        return res.status(200).json(result.rows[0])
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}