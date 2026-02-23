import React, { useState, useEffect } from "react";
import "./style/style.css";
import { useNavigate, Link } from "react-router-dom";

const ViewLeaveBalance = () => {
    const [balances, setBalances] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const fetchData = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem("token");
            if (!token) {
                navigate("/login");
                return;
            }

            const [balanceRes, employeeRes] = await Promise.all([
                fetch(`http://localhost:5000/api/balance/balance`, {
                    headers: { Authorization: `Bearer ${token}` }
                }),
                fetch(`http://localhost:5000/api/employee/employee`, {
                    headers: { Authorization: `Bearer ${token}` }
                }),
            ]);

            if (!balanceRes.ok || !employeeRes.ok) {
                throw new Error("Failed to fetch data from server");
            }

            const balanceData = await balanceRes.json();
            const employeeData = await employeeRes.json();

            setBalances(Array.isArray(balanceData) ? balanceData : []);
            setEmployees(Array.isArray(employeeData) ? employeeData : []);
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

    const deleteBalance = async (id) => {
        if (!window.confirm("Are you sure you want to delete this leave balance?")) return;
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`http://localhost:5000/api/balance/balance/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.ok) {
                alert("Balance Deleted Successfully");
                fetchData();
            } else {
                const data = await res.json();
                alert(data.message || data || "Failed to delete balance");
            }
        } catch (err) {
            console.error(err);
            alert("Connection Error");
        }
    };

    const getEmployeeName = (id) => {
        const emp = employees.find((e) => Number(e.emp_id) === Number(id));
        return emp ? emp.emp_name : "Unknown";
    };

    return (
        <div className="container">
            <div className="home1">
                <h3 className="title">View Leave Balances</h3>

                {loading && <div className="text-center" style={{ padding: "20px" }}>Loading...</div>}
                {error && <div className="error-message" style={{ color: "red", textAlign: "center", padding: "10px" }}>{error}</div>}

                {!loading && !error && (
                    <div className="table-responsive">
                        <table className="table table-bordered table-striped">
                            <thead className="table-dark">
                                <tr>
                                    <th>Sno#</th>
                                    <th>Employee</th>
                                    <th>Year</th>
                                    <th>Sick</th>
                                    <th>Vacation</th>
                                    <th>Personal</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {balances.length === 0 ? (
                                    <tr>
                                        <td colSpan="7" align="center">No Leave Balances Found</td>
                                    </tr>
                                ) : (
                                    balances.map((b, index) => (
                                        <tr key={b.balance_id || index}>
                                            <td>{index + 1}</td>
                                            <td>{getEmployeeName(b.employee_id)}</td>
                                            <td>{b.year}</td>
                                            <td>{b.sick_leave}</td>
                                            <td>{b.vacation_leave}</td>
                                            <td>{b.personal_leave}</td>
                                            <td>
                                                <Link to={`/edit-leave-balance/${b.balance_id}`} className="btn-edit">Edit</Link>
                                                <button className="btn-delete" onClick={() => deleteBalance(b.balance_id)}>Delete</button>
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

export default ViewLeaveBalance;