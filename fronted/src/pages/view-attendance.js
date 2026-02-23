import React, { useState, useEffect } from "react";
import "./style/style.css";
import { Link } from "react-router-dom";

const ViewAttendance = () => {
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [employee, setEmployee] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const token = localStorage.getItem("token");
                const [attendanceRes, employeeRes] = await Promise.all([
                    fetch(`http://localhost:5000/api/attendance/attendance`, {
                        headers: { Authorization: `Bearer ${token}` },
                    }),
                    fetch(`http://localhost:5000/api/employee/employee`, {
                        headers: { Authorization: `Bearer ${token}` },
                    })
                ]);

                const attendanceData = await attendanceRes.json();
                const employeeData = await employeeRes.json();

                if (!attendanceRes.ok) {
                    throw new Error(attendanceData.message || "Failed to fetch attendance");
                }
                if (!employeeRes.ok) {
                    throw new Error(employeeData.message || "Failed to fetch employees");
                }

                setAttendance(Array.isArray(attendanceData) ? attendanceData : []);
                setEmployee(Array.isArray(employeeData) ? employeeData : []);
            }
            catch (err) {
                console.error("Fetch Error", err);
                setError(err.message);
            }
            finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this attendance record?")) return;

        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/attendance/attendance/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });

            if (result.ok) {
                alert("Attendance Deleted Successfully");
                setAttendance(prev => prev.filter(att => att.attend_id !== id));
            }
            else {
                const data = await result.json();
                alert(data.message || "Failed to delete attendance");
            }
        }
        catch (err) {
            console.error(err);
            alert("Delete Attendance Error");
        }
    }

    return (
        <div className="container">
            <div className="home1">
                <h2 className="title">View Attendance</h2>
                {loading && <div className="text-center">Loading...</div>}
                {error && <div className="alert alert-danger">{error}</div>}
                <div className="table-responsive">
                    <table className="table table-bordered table-striped ">
                        <thead className="table-dark">
                            <tr>
                                <th>Sno#</th>
                                <th>Employee</th>
                                <th>Date</th>
                                <th>Check In</th>
                                <th>Check Out</th>
                                <th>Status</th>
                                <th>Notes</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {attendance.length === 0 ? (
                                <tr>
                                    <td colSpan="8" align="center">
                                        Attendance not Found
                                    </td>
                                </tr>
                            ) : (
                                attendance.map((att, index) => (
                                    <tr key={att.attend_id || index}>
                                        <td>{index + 1}</td>
                                        <td>{
                                            employee.find(e => String(e.emp_id) === String(att.employee_id))?.emp_name || "N/A"
                                        }
                                        </td>
                                        <td>{att.date}</td>
                                        <td>{att.check_in}</td>
                                        <td>{att.check_out}</td>
                                        <td>{att.status}</td>
                                        <td>{att.notes}</td>
                                        <td>
                                            <Link to={`/edit-attendance/${att.attend_id}`} className="btn-edit">Edit</Link>
                                            <button onClick={() => handleDelete(att.attend_id)} className="btn-delete">Delete</button>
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
export default ViewAttendance;