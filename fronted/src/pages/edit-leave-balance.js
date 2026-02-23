import React, { useState, useEffect } from "react";
import "./style/style.css";
import { useNavigate, useParams } from "react-router-dom";

const EditLeaveBalance = () => {
    const { id } = useParams();
    const [employee, setEmployee] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        employee_id: "",
        year: "",
        sick_leave: "",
        vacation_leave: "",
        personal_leave: ""
    });

    useEffect(() => {
        const fetchBalance = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/balance/balance/${id}`, {
                    method: "GET",
                    headers: { Authorization: `Bearer ${token}` },
                });
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data || data.message || "Failed To Fetch Leave Balance");
                }
                setFormData({
                    employee_id: data.employee_id || "",
                    year: data.year || "",
                    sick_leave: data.sick_leave || "",
                    vacation_leave: data.vacation_leave || "",
                    personal_leave: data.personal_leave || "",
                });
            } catch (err) {
                console.error(err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        const fetchEmployee = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/employee/employee`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (result.ok) {
                    const data = await result.json();
                    setEmployee(data);
                }
            } catch (err) {
                console.error("Error fetching employees", err);
            }
        };

        fetchBalance();
        fetchEmployee();
    }, [id]);


    const handleEditChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleUpdate = async (e) => {
        e.preventDefault()
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/balance/balance/${id}`, {
                method: "PUT",
                headers: { 'Content-Type': "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(formData),
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || data || "Failed To Update Leave Balance");
            }
            alert("Leave Balance updated successfully");
            navigate("/view-leave-balance");
        }
        catch (err) {
            console.error(err);
            setError(err.message);
            alert("Update Error: " + err.message);
        }
    }


    if (loading) return <div className="container"><p align="center">Loading...</p></div>;

    return (
        <div className="container">
            <div className="home">
                <h2 className="title">Edit Leave Balance</h2>
                {error && <p className="error-message" style={{ color: "red", textAlign: "center" }} >{error}</p>}
                <form onSubmit={handleUpdate}>
                    <div className="form-group">
                        <label>Employee Name  *</label>
                        <input
                            type="text"
                            value={employee.find((emp) => String(emp.emp_id) === String(formData.employee_id))?.emp_name || "Loading..."}
                            readOnly
                            style={{ backgroundColor: "#f0f0f0" }}
                        />
                    </div>

                    <div className="form-group">
                        <label>Year *</label>
                        <input type="number" name="year" required value={formData.year} onChange={handleEditChange} ></input>
                    </div>

                    <div className="form-group">
                        <label>Sick Leave *</label>
                        <input type="number" name="sick_leave" required placeholder="Enter..." value={formData.sick_leave} onChange={handleEditChange} ></input>
                    </div>

                    <div className="form-group">
                        <label>Vacation Leave *</label>
                        <input type="number" name="vacation_leave" required placeholder="Enter..." value={formData.vacation_leave} onChange={handleEditChange} ></input>
                    </div>

                    <div className="form-group">
                        <label>Personal Leave *</label>
                        <input type="number" name="personal_leave" required placeholder="Enter..." value={formData.personal_leave} onChange={handleEditChange} ></input>
                    </div>

                    <button type="submit" className="btn">Update</button>

                </form>
            </div>
        </div>
    )
}
export default EditLeaveBalance;