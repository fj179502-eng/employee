import React, { useState } from "react";
import "./style/style.css";
import { useNavigate } from "react-router-dom";

const AddDepartment = () => {
    const [depName, setDepName] = useState("");
    const [description, setDescription] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            const token = localStorage.getItem("token");
            const body = { dep_name: depName, description: description };
            const result = await fetch(`http://localhost:5000/api/department/department`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("token")}` },
                body: JSON.stringify(body)
            })

            let data;
            const contentType = result.headers.get("content-type");
            if (contentType && contentType.indexOf("application/json") !== -1) {
                data = await result.json();
            } else {
                data = await result.text();
            }

            if (result.ok) {
                navigate("/view-department");
            }
            else {
                setError(data.message || data || "Add Department Failed");
            }
        }
        catch (err) {
            console.error(err);
            setError(err.message || "Add Department Failed ");
        }
        finally {
            setLoading(false)
        }
    }

    return (
        <div className="container">
            <div className="home">
                {error && <div className="Server-error">{error}</div>}
                <h2 className="title">Add Department</h2>
                <form onSubmit={onSubmitForm}>
                    <div className="form-group">
                        <label>Department Name *</label>
                        <input type="text" required name="department" placeholder="Enter..." value={depName} onChange={(e) => setDepName(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label>Descriptions *</label>
                        <textarea required name="description" placeholder="Enter..." value={description} onChange={(e) => setDescription(e.target.value)} />
                    </div>
                    <br />
                    <div align="center">
                        <button type="submit" className="btn">Add</button>
                    </div>
                    <p><br /></p>
                </form>
            </div>
        </div>
    )

}
export default AddDepartment;
