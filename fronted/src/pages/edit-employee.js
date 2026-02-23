import React, { useState, useEffect } from "react";
import "./style/style.css";
import { useNavigate, useParams } from "react-router-dom";

const EditEmployee = () => {
    const { id } = useParams();
    const [employee, setEmployee] = useState([]);
    const [department, setDepartment] = useState([])
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const [editEmployee, setEditEmployee] = useState(null);
    const [formData, setFormData] = useState({ emp_name: "", user_id: "", employee_code: "", department_id: "", postion: "", salary: "", join_date: "", status: "", phone: "", address: "" });


    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/employee/employee/${id}`, {
                    method: "GET",
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Failed to fetch Employee")
                }

                // Format date for the HTML date input (YYYY-MM-DD)
                if (data.join_date) {
                    data.join_date = new Date(data.join_date).toISOString().split('T')[0];
                }

                setEditEmployee(data);
                setFormData({
                    emp_name: data.emp_name || "",
                    user_id: data.user_id || "",
                    employee_code: data.employee_code || "",
                    department_id: data.department_id || "",
                    postion: data.postion || "",
                    salary: data.salary || "",
                    join_date: data.join_date || "",
                    status: data.status || "",
                    phone: data.phone || "",
                    address: data.address || ""
                });
                setLoading(false);
            }
            catch (err) {
                console.error(err);
                setError(err.message || "Database Error")
            }
            finally {
                setLoading(false)
            }
        }

        fetchEmployee();
    }, [id]);


    const hanldeEditChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }
    const handleUpdate = async (e) => {
        e.preventDefault()
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/employee/employee/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(formData),
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Failed to update Employee");
            }
            alert("Employee Updated Successfully");
            navigate("/view-employee");
        }
        catch (err) {
            console.error(err);
            setError(err.message);
            alert("Server error: " + err.message);
        }
    }

    useEffect(() => {
        const fetchDepartment = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/department/department`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
                if (result.ok) {
                    const data = await result.json();
                    setDepartment(data)
                }
            }
            catch (err) {
                console.error("Error Fetching Department:", err);
            }
        }
        fetchDepartment();
    }, []);



    return (
        <div className="container">
            <div className="home2">
                {error && <div className="Server-error">{error}</div>}
                <h2 className="title">Edit Employee</h2>
                <form onSubmit={handleUpdate}>
                    <div className="forms">
                        <div className="form-group">
                            <label>Employee Name *</label>
                            <input type="text" name="emp_name" value={formData.emp_name} onChange={hanldeEditChange} required />
                        </div>
                        <div className="form-group">
                            <label>Role (Read Only)</label>
                            <input type="text" value={formData.role || "Employee"} readOnly style={{ backgroundColor: '#f0f0f0' }} />
                        </div>
                    </div>

                    <div className="forms">
                        <div className="form-group">
                            <label>Employee Code *</label>
                            <input type="text" name="employee_code" placeholder="Enter Code" required value={formData.employee_code} onChange={hanldeEditChange} />
                        </div>
                        <div className="form-group">
                            <label>Department*</label>
                            <select name="department_id" required className="form-control" value={formData.department_id} onChange={hanldeEditChange} >
                                <option value="">Select Department</option>
                                {department.map((dep) => (
                                    <option key={dep.dep_id} value={dep.dep_id}>{dep.dep_name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="forms">
                        <div className="form-group">
                            <label>Position*</label>
                            <input type="text" name="postion" placeholder="Enter Position" required value={formData.postion} onChange={hanldeEditChange} />
                        </div>
                        <div className="form-group">
                            <label>Salary *</label>
                            <input type="number" name="salary" placeholder="Enter Salary" required value={formData.salary} onChange={hanldeEditChange} />
                        </div>
                    </div>

                    <div className="forms">
                        <div className="form-group">
                            <label>Join Date *</label>
                            <input type="date" name="join_date" required value={formData.join_date} onChange={hanldeEditChange} />
                        </div>
                        <div className="form-group">
                            <label>Status *</label>
                            <select name="status" required className="form-control" value={formData.status} onChange={hanldeEditChange} >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                                <option value="Terminated">Terminated</option>
                            </select>
                        </div>
                    </div>

                    <div className="forms">
                        <div className="form-group">
                            <label>Mobile No *</label>
                            <input type="text" name="phone" placeholder="Enter Mobile No" required value={formData.phone} onChange={hanldeEditChange} />
                        </div>
                        <div className="form-group">
                            <label>Address *</label>
                            <textarea name="address" placeholder="Enter Address" required value={formData.address} onChange={hanldeEditChange} />
                        </div>
                    </div>

                    <div align="center">
                        <button type="submit" className="btn3">Update</button>
                    </div>
                </form>

            </div>
        </div>
    );
};
export default EditEmployee;