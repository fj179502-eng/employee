import bcrypt from "bcryptjs";
import pool from "../config/db.js";
import { generateToken } from "../utils/generateToken.js";

export const register = async (req, res) => {
    try {
        const { name, email, role, password } = req.body;
        if (!name || !email || !role || !password) {
            return res.status(402).json("All fields are required");
        }
        const userExist = await pool.query(`SELECT * FROM users WHERE email=$1`, [email]);
        if (userExist.rows.length > 0) {
            return res.status(400).json("User Already exist");
        }
        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await pool.query(`INSERT INTO users(name,email,role,password)VALUES($1,$2,$3,$4) RETURNING *`, [name, email, role, hashedPassword]);
        return res.status(200).json({
            user_id: result.rows[0].user_id,
            name: result.rows[0].name,
            email: result.rows[0].email,
            role: result.rows[0].role,
            password: result.rows[0].password,
            token: generateToken(result.rows[0])
        })
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error: " + err.message);
    }
}

export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(402).json("All Fields are required");
        }

        const result = await pool.query(
            `SELECT u.*, e.emp_id 
             FROM users u 
             LEFT JOIN employees e ON u.user_id = e.user_id 
             WHERE u.email = $1`,
            [email]
        );

        if (result.rows.length === 0) {
            return res.status(400).json("Invalid Email or Password");
        }
        const user = result.rows[0];
        const vaildPassword = await bcrypt.compare(password, user.password);
        if (!vaildPassword) {
            return res.status(400).json("Invalid Email or Password");
        }
        res.json({
            user_id: user.user_id,
            emp_id: user.emp_id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user)
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json("Database Error: " + err.message);
    }
};