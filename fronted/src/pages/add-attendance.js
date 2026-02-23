import React, { useEffect, useState } from "react";
import "./style/style.css";
import { useNavigate } from "react-router-dom";
const AddAttendance = () => {
    const [empName, setEmpName] = useState("");
    const [date, setDate] = useState("");
    const [checkIn, setCheckIn] = useState("");
    const [checkOut, setCheckOut] = useState("");
    const [status, setStatus] = useState("");
    const [notes, setNotes] = useState("");
    const navigate = useNavigate();

    const [user, setUser] = useState("");
    const [postion, setPostion] = useState("")
    const [loading, setLoading] = useState(false);
    const [Error, setError] = useState(null);

    useEffect(() => {
        const loggedInUser = JSON.parse(localStorage.getItem("user"));
        if (loggedInUser) {
            setEmpName(loggedInUser.name || "");
            setPostion(loggedInUser.role || "");
            setUser(loggedInUser.emp_id || "");
        }
    }, []);

    const onSubmitForm = async (e) => {
        e.preventDefault();
        try {
            if (!user) {
                setError("You must have an employee profile to add attendance. Please contact admin.");
                return;
            }
            const token = localStorage.getItem("token");

            const body = {
                employee_id: user, date: date, check_in: checkIn, check_out: checkOut, status, notes
            };
            const result = await fetch(`http://localhost:5000/api/attendance/attendance`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(body),
            });
            const resData = await result.json();

            if (result.ok) {
                alert("Attendance Add Successfully");
                navigate("/view-attendance");
            } else {
                setError(resData.err || resData.message || "Add attendance Failed");
            }
        } catch (err) {
            console.error(err);
            setError(err.message || "Connection Error");
        }
    };


    return (
        <div className="container">
            <div className="home">
                <h2 className="title">Add Attendance</h2>
                {Error && <p className="error-message" style={{ color: "red", textAlign: "center" }}>{Error}</p>}
                <form onSubmit={onSubmitForm}>

                    <div className="form-group">
                        <label>Employee Name *</label>
                        <input type="text" value={empName} readOnly style={{ backgroundColor: "#f0f0f0" }} />
                    </div>

                    <div className="form-group">
                        <label>Date *</label>
                        <input type="date" name="date" required value={date} onChange={(e) => setDate(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label>Check In *</label>
                        <input type="time" name="checkin" required value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label>Check Out *</label>
                        <input type="time" name="checkout" required value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label>Status *</label>
                        <select id="status" name="status" required value={status} onChange={(e) => setStatus(e.target.value)}>
                            <option value="">Select</option>
                            <option value="present">Present</option>
                            <option value="absent">Absent</option>
                            <option value="late">Late</option>
                            <option value="half_day" >Half Day</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Notes  *</label>
                        <textarea name="notes" required value={notes} onChange={(e) => setNotes(e.target.value)} />
                    </div>

                    <div align="center">
                        <button type="submit" className="btn">Add</button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default AddAttendance;
