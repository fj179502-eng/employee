import React, { useState, useEffect } from "react";
import "./style/style.css";
import { useNavigate, Link } from "react-router-dom";

const ViewEmployee = () => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [departments, setDepartments] = useState([]);
    const navigate = useNavigate();

    const fetchAllData = async () => {
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                navigate("/login");
                return;
            }

            const [empRes, depRes] = await Promise.all([
                fetch("http://localhost:5000/api/employee/employee", {
                    headers: { Authorization: `Bearer ${token}` }
                }),
                fetch("http://localhost:5000/api/department/department", {
                    headers: { Authorization: `Bearer ${token}` }
                })
            ]);

            if (!empRes.ok) throw new Error("Failed to fetch employees");
            if (!depRes.ok) throw new Error("Failed to fetch departments");

            const empData = await empRes.json();
            const depData = await depRes.json();

            setEmployees(Array.isArray(empData) ? empData : []);
            setDepartments(Array.isArray(depData) ? depData : []);
        } catch (err) {
            console.error("Fetch Error:", err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAllData();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this employee?")) return;

        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`http://localhost:5000/api/employee/employee/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.ok) {
                alert("Employee deleted successfully");
                fetchAllData();
            } else {
                alert("Failed to delete employee");
            }
        } catch (err) {
            console.error(err);
            alert("Error deleting employee");
        }
    };

    return (
        <div className="container">
            <div className="home1">
                <h2 className="title">View Employees</h2>

                {loading && <div className="text-center">Loading...</div>}
                {error && <div className="alert alert-danger">{error}</div>}

                <div className="table-responsive">
                    <table className="table table-bordered table-striped">
                        <thead className="table-dark">
                            <tr>
                                <th>Sno#</th>
                                <th>Emp Name</th>
                                <th>Code</th>
                                <th>Department</th>
                                <th>Position</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {!loading && employees.length === 0 ? (
                                <tr>
                                    <td colSpan="6" align="center">
                                        No Employees Found
                                    </td>
                                </tr>
                            ) : (
                                employees.map((emp, index) => (
                                    <tr key={emp.emp_id || index}>
                                        <td>{index + 1}</td>
                                        <td>{emp.emp_name}</td>
                                        <td>{emp.employee_code}</td>
                                        <td>
                                            {departments.find(d => String(d.dep_id) === String(emp.department_id))?.dep_name || "N/A"}
                                        </td>
                                        <td>{emp.postion}</td>
                                        <td>
                                            <Link to={`/employee-profile/${emp.emp_id}`} className="btn-edit" style={{ background: '#52c41a' }}>View</Link>
                                            <Link to={`/edit-employee/${emp.emp_id}`} className="btn-edit" >Edit</Link>
                                            <button onClick={() => handleDelete(emp.emp_id)} className="btn-delete" >Delete</button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ViewEmployee;
{/* 7505123346 */}