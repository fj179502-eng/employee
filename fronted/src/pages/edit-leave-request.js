import React, { useState, useEffect } from "react";
import "./style/style.css";
import { useNavigate, useParams } from "react-router-dom";

const EditLeaveRequest = () => {
    const { id } = useParams();
    const [empName, SetEmpName] = useState("");
    const [leaveType, setLeaveType] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [days, setDays] = useState("");
    const [reason, setReason] = useState("");
    const [status, setStatus] = useState("")
    const [approvedAt, setApprovedAt] = useState("");
    const [userId, setUserId] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchLeaveRequest = async () => {
            try {
                const token = localStorage.getItem("token");
                const res = await fetch(`http://localhost:5000/api/request/request/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                const request = await res.json();

                if (res.ok && request) {
                    setUserId(request.employee_id);
                    setLeaveType(request.leave_type);
                    setStartDate(request.start_date ? request.start_date.split('T')[0] : "");
                    setEndDate(request.end_date ? request.end_date.split('T')[0] : "");
                    setDays(request.days);
                    setReason(request.reason);
                    setStatus(request.status);
                    setApprovedAt(request.approved_at ? request.approved_at.slice(0, 16) : "");

                    // Fetch employee name
                    const empRes = await fetch(`http://localhost:5000/api/employee/employee/${request.employee_id}`, {
                        headers: { Authorization: `Bearer ${token}` }
                    });
                    const empData = await empRes.json();
                    SetEmpName(empData.emp_name || "Unknown");
                } else {
                    setError("Leave Request not found");
                }
            } catch (err) {
                console.error(err);
                setError("Connection Error");
            } finally {
                setLoading(false);
            }
        };
        fetchLeaveRequest();
    }, [id]);

    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const body = {
                employee_id: userId, leave_type: leaveType, start_date: startDate, end_date: endDate, days: days,
                reason: reason, status: status, approved_at: approvedAt || null
            };
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/request/request/${id}`, {
                method: "PUT",
                headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                body: JSON.stringify(body)
            })

            if (result.ok) {
                alert("Leave Request Updated Successfully");
                navigate("/view-leave-request");
            }
            else {
                const data = await result.json();
                setError(data.message || "Updating Leave request Failed");
            }
        }
        catch (err) {
            console.error(err.message || "Connection Error");
            setError("Connection Error");
        } finally {
            setLoading(false);
        }
    }

    if (loading) return <div className="container"><div className="home">Loading...</div></div>;

    return (
        <div className="container">
            <div className="home">
                <h2 className="title">Edit Leave Request</h2>
                {error && <p className="error-message" style={{ color: "red", textAlign: "center" }}>{error}</p>}
                <form onSubmit={onSubmitForm}>
                    <div className="form-group">
                        <label>Employee</label>
                        <input type="text" value={empName} readOnly style={{ backgroundColor: "#f0f0f0" }} />
                    </div>

                    <div className="form-group">
                        <label>Leave Type *</label>
                        <select id="type" required name="type" value={leaveType} onChange={(e) => setLeaveType(e.target.value)}>
                            <option value="">Select</option>
                            <option value="sick"> Sick</option>
                            <option value="vacation"> Vacation</option>
                            <option value="personal">Personal</option>
                            <option value="emergency">Emergency</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Start Date *</label>
                        <input type="date" name="start" required value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                    </div>
                    <div className="form-group">
                        <label>End Date *</label>
                        <input type="date" name="end" required value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label>Days *</label>
                        <input type="number" name="days" required value={days} onChange={(e) => setDays(e.target.value)} />
                    </div>
                    <div className="form-group">
                        <label>Reason *</label>
                        <textarea name="reason" required value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Enter..." />
                    </div>

                    <div className="form-group">
                        <label>Status *</label>
                        <select id="status" required name="status" value={status} onChange={(e) => setStatus(e.target.value)}>
                            <option value="">Select</option>
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                            <option value="rejected">Rejected</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Approved At (Optional)</label>
                        <input type="datetime-local" name="time" value={approvedAt} onChange={(e) => setApprovedAt(e.target.value)} />
                    </div>

                    <button type="submit" className="btn" disabled={loading}>
                        {loading ? "Updating..." : "Update"}
                    </button>

                </form>
            </div>
        </div>
    );
};

export default EditLeaveRequest;
