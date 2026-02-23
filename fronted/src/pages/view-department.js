import React, { useState, useEffect } from "react";
import "./style/style.css";
import { Link } from "react-router-dom";

const ViewDepartment = () => {
    const [department, setDepartment] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const getDepartment = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/department/department`, {
                method: "GET",
                headers: { Authorization: `Bearer ${token}` }
            })

            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Failed to fetch Department");
            }
            setDepartment(data);
            setError(null);
        }
        catch (err) {
            console.error(err);
            setError(err.message || "Database Error");
        }
        finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getDepartment();
    }, [])

    const deleteDep = async (id) => {
        if (window.confirm("Are you sure you want to delete this department?")) {
            try {
                const token = localStorage.getItem("token");
                const res = await fetch(`http://localhost:5000/api/department/department/${id}`, {
                    method: "DELETE",
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (res.ok) {
                    setDepartment(department.filter(dep => dep.dep_id !== id));
                    alert("Department Deleted Successfully");
                } else {
                    const data = await res.json();
                    alert(data.message || "Delete Failed");
                }
            } catch (err) {
                console.error(err);
                alert("Error deleting department");
            }
        }
    }

    return (
        <div className="container">
            <div className="home1">
                <h2 className="title">View Department</h2>

                {loading && <div className="text-center">Loading Departments...</div>}
                {error && <div className="alert alert-danger">{error}</div>}
                <div className="table-responsive">
                    <table className="table table-bordered table-striped">
                        <thead className="table-dark">
                            <tr>
                                <th>Sno#</th>
                                <th>Department Name</th>
                                <th>Descriptions</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {!loading && department.length === 0 ? (
                                <tr>
                                    <td colSpan="4" align="center">Department Not Found</td>
                                </tr>
                            ) : (
                                department.map((dep, index) => (
                                    <tr key={dep.dep_id || index} >
                                        <td>{index + 1}</td>
                                        <td>{dep.dep_name}</td>
                                        <td>{dep.description}</td>
                                        <td>
                                            <Link to={`/edit-department/${dep.dep_id}`} className="btn-edit">Edit</Link>
                                            <button onClick={() => deleteDep(dep.dep_id)} className="btn-delete">Delete</button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
export default ViewDepartment;