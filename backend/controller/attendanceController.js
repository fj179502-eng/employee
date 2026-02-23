import pool from "../config/db.js";

export const addAttendance = async (req, res, next) => {
    try {
        const { employee_id, date, check_in, check_out, status, notes } = req.body;
        if (!employee_id || !date || !check_in || !check_out || !status || !notes) {
            return res.status(402).json({ message: "All Fields are required" });
        }
        const result = await pool.query(`INSERT INTO attendance(employee_id, date, check_in, check_out, status, notes) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`, [employee_id, date, check_in, check_out, status, notes])
        return res.status(200).json(result.rows[0]);

    }
    catch (err) {
        console.error("Dataabse Error Details", err);
        return res.status(500).json({ message: "Database Error", error: err.message, detail: err.detail });
    }
}

export const getAllAttendance = async (req, res, next) => {
    try {
        const result = await pool.query(`SELECT * FROM attendance`)
        return res.status(200).json(result.rows);
    }
    catch (err) {
        console.error("Database Error Details", err);
        return res.status(500).json({ message: "Database Error", error: err.message });
    }
}

export const updateAttendance = async (req, res, next) => {
    try {
        const { id } = req.params; // Changed from req.body to req.params to match route
        const { employee_id, date, check_in, check_out, status, notes } = req.body;
        if (!employee_id || !date || !check_in || !check_out || !status || !notes) {
            return res.status(402).json({ message: "All Fields are required" });
        }
        const result = await pool.query(`UPDATE attendance set employee_id=$1, date=$2, check_in=$3, check_out=$4, status=$5, notes=$6 WHERE attend_id=$7 RETURNING *`, [employee_id, date, check_in, check_out, status, notes, id])
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Attendance record not found" });
        }
        return res.status(200).json(result.rows[0]);

    }
    catch (err) {
        console.error("Dataabse Error Details", err);
        return res.status(500).json({ message: "Database Error", error: err.message, detail: err.detail });
    }
}

export const deleteAttendance = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM attendance WHERE attend_id=$1 RETURNING *`, [id]);
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error("Dataabse Error Details", err);
        return res.status(500).json({ message: "Database Error", error: err.message, detail: err.detail });
    }
}


export const getAttendanceById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM attendance WHERE attend_id=$1`, [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Attendance record not found" });
        }
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error("Database Error Details", err);
        return res.status(500).json({ message: "Database Error", error: err.message });
    }
}