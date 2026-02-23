import pool from "../config/db.js";
export const addDepartment = async (req, res, next) => {
    try {
        const { dep_name, description } = req.body;
        if (!dep_name || !description) {
            return res.status(402).json("All Fields are required");
        }
        const result = await pool.query(`INSERT INTO departments (dep_name,description)VALUES($1,$2)RETURNING *`, [dep_name, description]);
        res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");

    }
}

export const getAllDepartment = async (req, res, next) => {
    try {
        const result = await pool.query(`SELECT * FROM departments`);
        res.status(200).json(result.rows);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getDepartment = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            "SELECT * FROM departments WHERE dep_id=$1",
            [id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Department not found" });
        }

        return res.status(200).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};


export const updateDepartment = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { dep_name, description } = req.body;
        if (!dep_name || !description) {
            return res.status(402).json("All Fields are required");
        }
        const result = await pool.query(`UPDATE departments set dep_name=$1,description=$2 WHERE  dep_id=$3 RETURNING *`, [dep_name, description, id]);
        res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");

    }
}


export const deleteDepartment = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM departments WHERE  dep_id=$1 RETURNING *`, [id]);
        res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");

    }
}