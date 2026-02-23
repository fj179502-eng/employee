import React, { useState, useEffect } from "react";
import "./style/style.css";
import { useNavigate } from "react-router-dom";

const AddEmployee = () => {
    const [empName, setEmpName] = useState("");
    const [userID, setUser] = useState("");
    const [empCode, setEmpCode] = useState("");
    const [depid, setDepId] = useState("");
    const [postion, setPostion] = useState("");
    const [postion1, setPostion1] = useState("");
    const [salary, setSalary] = useState("");
    const [joinDate, setJoinDate] = useState("");
    const [status, setStatus] = useState("Active");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");

    const [departments, setDepartments] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const loggedInUser = JSON.parse(localStorage.getItem("user"));
        if (loggedInUser) {
            setEmpName(loggedInUser.name || "");
            setPostion(loggedInUser.role || "");
            setUser(loggedInUser.user_id || "");
        }

        const fetchDepartments = async () => {
            try {
                const token = localStorage.getItem("token");
                const res = await fetch("http://localhost:5000/api/department/department", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (res.ok) {
                    const data = await res.json();
                    setDepartments(data);
                }
            } catch (err) {
                console.error("Error fetching departments:", err);
            }
        };
        fetchDepartments();
    }, []);

    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem("token");
            const finalPosition = postion1 || postion;

            const body = { emp_name: empName, user_id: userID, employee_code: empCode, department_id: depid, postion: finalPosition, salary: salary, join_date: joinDate, status: status, phone: phone, address: address };

            const result = await fetch(`http://localhost:5000/api/employee/employee`, {
                method: "POST", headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                body: JSON.stringify(body)
            });

            const data = await result.json();

            if (result.ok) {
                // Update local storage and context with the new emp_id
                const loggedInUser = JSON.parse(localStorage.getItem("user"));
                if (loggedInUser && data.emp_id) {
                    loggedInUser.emp_id = data.emp_id;
                    localStorage.setItem("user", JSON.stringify(loggedInUser));
                }

                alert("Employee Added Successfully!");
                navigate("/view-employee");
            } else {
                setError(data.error || data.message || data || "Add Employee Failed");
            }
        } catch (err) {
            console.error(err);
            setError("Connection Error: " + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="home2">
                <h2 className="title">Add Employee</h2>
                {error && <div className="alert alert-danger" style={{ color: 'red', textAlign: 'center', marginBottom: '10px', padding: '10px', background: '#fee' }}>{error}</div>}

                <form onSubmit={onSubmitForm}>
                    <div className="forms">
                        <div className="form-group">
                            <label>Employee Name *</label>
                            <input type="text" value={empName} readOnly style={{ backgroundColor: '#f0f0f0' }} />
                        </div>
                        <div className="form-group">
                            <label>Role *</label>
                            <input type="text" value={postion} readOnly style={{ backgroundColor: '#f0f0f0' }} />
                        </div>
                    </div>

                    <div className="forms">
                        <div className="form-group">
                            <label>Employee Code *</label>
                            <input type="text" placeholder="Enter Code" value={empCode} onChange={(e) => setEmpCode(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <label>Department*</label>
                            <select value={depid} onChange={(e) => setDepId(e.target.value)} required className="form-control" >
                                <option value="">Select Department</option>
                                {departments.map(dep => (
                                    <option key={dep.dep_id} value={dep.dep_id}>{dep.dep_name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="forms">
                        <div className="form-group">
                            <label>Postion*</label>
                            <input type="text" placeholder="Enter Postion" value={postion1} onChange={(e) => setPostion1(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <label>Salary *</label>
                            <input type="number" placeholder="Enter Salary" value={salary} onChange={(e) => setSalary(e.target.value)} required />
                        </div>
                    </div>

                    <div className="forms">
                        <div className="form-group">
                            <label>Join Date *</label>
                            <input type="date" value={joinDate} onChange={(e) => setJoinDate(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <label>Status *</label>
                            <select value={status} onChange={(e) => setStatus(e.target.value)} required className="form-control" >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                                <option value="Terminated">Terminated</option>
                            </select>
                        </div>
                    </div>


                    <div className="forms">
                        <div className="form-group">
                            <label>Mobile No *</label>
                            <input type="text" placeholder="Enter Mobile No" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <label>Address *</label>
                            <textarea placeholder="Enter Address" value={address} onChange={(e) => setAddress(e.target.value)} required />
                        </div>
                    </div>

                    <div align="center">
                        <button type="submit" className="btn3" disabled={loading}>
                            {loading ? "Adding..." : "Add Employee"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddEmployee;

//R-489,Block 16,Mansoora Ground,opposite Eid Gah Gate,Krachi
