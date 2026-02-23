import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./style/style.css";

const Register = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            const body = { name, email, role, password };
            const result = await fetch(`http://localhost:5000/api/auth/register`, {
                method: "POST",
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });
            const data = await result.json();
            if (result.ok) {
                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify({
                    user_id: data.user_id,
                    name: data.name,
                    email: data.email,
                    role: data.role
                }));
                navigate("/Login");
            } else {
                setError(data.message || data || "Registration Failed. Please try again");
            }
        }
        catch (err) {
            console.error(err);
            setError("Registration Failed. Please try again");
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="home">
                <h2 className="title">Registration</h2>
                {error && <div className="login-error">{error}</div>}
                <form onSubmit={onSubmitForm}>
                    <div className="form-group">
                        <label>Name*</label>
                        <input type="text" required name="name" placeholder="Enter Name" value={name} onChange={(e) => setName(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label>Email*</label>
                        <input type="email" required name="email" placeholder="Enter Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label>Role*</label>
                        <select required name="role" className="form-control" value={role} onChange={(e) => setRole(e.target.value)}>
                            <option value="">Select Role</option>
                            <option value="admin">Admin</option>
                            <option value="manager">Manager</option>
                            <option value="employee">Employee</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Password*</label>
                        <input type="password" required name="password" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>

                    <div align="center">
                        <button type="submit" className="btn" disabled={loading}>
                            {loading ? "Registering..." : "Register"}
                        </button>
                    </div>

                    <div align="center" style={{ marginTop: "10px" }}>
                        <h6>Already have an account? <Link to="/login">Login</Link></h6>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
