import React, { useState, useEffect } from "react";
import "./style/style.css";
import { useNavigate, Link } from "react-router-dom";

const ViewLeaveRequest = () => {
    const [leaveRequest, setLeaveRequest] = useState([]);
    const [employee, setEmployee] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const fetchData = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem("token");
            const [requestRes, employeeRes] = await Promise.all([
                fetch(`http://localhost:5000/api/request/request`, {
                    headers: { Authorization: `Bearer ${token}` }
                }),
                fetch(`http://localhost:5000/api/employee/employee`, {
                    headers: { Authorization: `Bearer ${token}` }
                }),
            ]);

            if (!requestRes.ok || !employeeRes.ok) {
                throw new Error("Failed to fetch data from server");
            }

            const requestData = await requestRes.json();
            const employeeData = await employeeRes.json();

            setLeaveRequest(Array.isArray(requestData) ? requestData : []);
            setEmployee(Array.isArray(employeeData) ? employeeData : []);
        }
        catch (err) {
            console.error("Fetch Error", err);
            setError(err.message || "An error occurred while fetching data");
        }
        finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const deleteRequest = async (id) => {
        if (!window.confirm("Are you sure you want to delete this leave request?")) return;
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`http://localhost:5000/api/request/request/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.ok) {
                alert("Request Deleted Successfully");
                fetchData();
            } else {
                const data = await res.json();
                alert(data.message || "Failed to delete request");
            }
        } catch (err) {
            console.error(err);
            alert("Connection Error");
        }
    };

    const getEmployeeName = (id) => {
        const emp = employee.find((e) => e.emp_id === id);
        return emp ? emp.emp_name : "Unknown";
    };

    const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        return new Date(dateString).toLocaleDateString();
    };

    return (
        <div className="container">
            <div className="home1">
                <h3 className="title">View Leave Requests</h3>

                {loading && <div className="text-center" style={{ padding: "20px" }}>Loading...</div>}
                {error && <div className="error-message" style={{ color: "red", textAlign: "center", padding: "10px" }}>{error}</div>}

                {!loading && !error && (
                    <div className="table-responsive">
                        <table className="table table-bordered table-striped">
                            <thead className="table-dark">
                                <tr>
                                    <th>Sno#</th>
                                    <th>Employee</th>
                                    <th>Type</th>
                                    <th>Start</th>
                                    <th>End</th>
                                    <th>Days</th>
                                    <th>Reason</th>
                                    <th>Status</th>
                                    <th>Approved At</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {leaveRequest.length === 0 ? (
                                    <tr>
                                        <td colSpan="10" align="center">No Leave Requests Found</td>
                                    </tr>
                                ) : (
                                    leaveRequest.map((re, index) => (
                                        <tr key={re.req_id || index}>
                                            <td>{index + 1}</td>
                                            <td>{getEmployeeName(re.employee_id)}</td>
                                            <td>{re.leave_type}</td>
                                            <td>{formatDate(re.start_date)}</td>
                                            <td>{formatDate(re.end_date)}</td>
                                            <td>{re.days}</td>
                                            <td>{re.reason}</td>
                                            <td>
                                                <span className={`status-${re.status}`}>
                                                    {re.status}
                                                </span>
                                            </td>
                                            <td>{re.approved_at ? new Date(re.approved_at).toLocaleString() : "Pending"}</td>
                                            <td>
                                                <Link to={`/edit-leave-request/${re.req_id}`} className="btn-edit" style={{ marginRight: '5px' }} >Edit</Link>
                                                <p></p>
                                                <button className="btn-delete" onClick={() => deleteRequest(re.req_id)}>Delete</button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ViewLeaveRequest;