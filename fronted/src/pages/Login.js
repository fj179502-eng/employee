import React, { useState, useContext } from "react";
import { AuthContext } from "../auth/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import "./style/style.css";
const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const { login } = useContext(AuthContext);

    const navigate = useNavigate();
    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            const body = { email, password };
            const result = await fetch(`http://localhost:5000/api/auth/login`, {
                method: "POST",
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            })
            const data = await result.json();
            if (result.ok) {
                localStorage.setItem("token", data.token);
                const userData = {
                    user_id: data.user_id,
                    emp_id: data.emp_id,
                    name: data.name,
                    email: data.email,
                    role: data.role
                };
                localStorage.setItem("user", JSON.stringify(userData));
                login(userData);
                navigate("/dashboard");
            } else {
                setError(data || "Login Failed. Please try again");
            }
        }
        catch (err) {
            console.error(err);
            setError("Login Failed. Please try again");
        }
        finally {
            setLoading(false);
        }
    }

    return (

        <div className="container">
            <div className="home">
                <h2 className="title">Welcome To Login Page</h2>
                {error && <div className="login-error">{error}</div>}
                <form onSubmit={onSubmitForm}>
                    <div className="form-group">
                        <label>Email*</label>
                        <input type="email" required name="email" placeholder="Enter..." value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label>Password*</label>
                        <input type="password" required name="password" placeholder="Enter..." value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <br />
                    <div align="center">
                        <button type="submit" className="btn">Login</button>
                    </div>

                    <div align="center">
                        <Link to="#" className="btn1">Forget Password</Link>
                    </div>

                    <div align="center">
                        <Link to="/register" className="btn2">Register</Link>
                    </div>

                    <p><br /></p>

                </form>

            </div>
        </div>

    )
}
export default Login;
