import React, { useState, useEffect, use } from "react";
import "./style/style.css";
import { useNavigate, useParams } from "react-router-dom";
const EditAttendance = () => {
    const { id } = useParams();
    const [Attendance, setAttendance] = useState([]);
    const [employee, setEmployee] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const [editAttendance, setEditAttendance] = useState([]);;
    const [formdata, setFormData] = useState({ employee_id: "", date: "", check_in: "", check_out: "", status: "", notes: "" });

    useEffect(() => {
        const fetchAttendance = async (req, res) => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/attendance/attendance/${id}`, {
                    method: "GET",
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Failed to fetch Attendance")
                }

                setEditAttendance(data);
                const formattedDate = data.date ? new Date(data.date).toISOString().split('T')[0] : "";
                setFormData({
                    employee_id: data.employee_id || "",
                    date: formattedDate,
                    check_in: data.check_in || "",
                    check_out: data.check_out || "",
                    status: data.status || "",
                    notes: data.notes || "",

                });
                setLoading(false);

            }
            catch (err) {
                console.error(err);
                setError(err.message || "DataBase Errro");
            }
        }
        fetchAttendance();
    }, []);

    const hanldeEditChange = async (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }
    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/attendance/attendance/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(formdata)
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Faild to Update Attendance");
            }
            alert("Attendance Upate Successfully");
            navigate("/view-attendance");

        }
        catch (err) {
            console.error(err);
            setError(err.messaage);
            alert("Server Error ", + err.message);
        }
    }

    useEffect(() => {
        const fetchEmployee = async (req, res) => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/employee/employee`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                if (result.ok) {
                    const data = await result.json()
                    setEmployee(data);
                }
            }
            catch (err) {
                console.error("Error fetching a Department", err);
            }
        }
        fetchEmployee();
    }, [])

    return (
        <div className="container">
            <div className="home">
                {error && <div className="Server-error">{error}</div>}
                <h2 className="title">Edit Attendance</h2>

                <form onSubmit={handleUpdate}>

                    <div className="form-group">
                        <label>Employee Name *</label>
                        <input
                            type="text"
                            value={employee.find((emp) => String(emp.emp_id) === String(formdata.employee_id))?.emp_name || ""}
                            readOnly
                            style={{ backgroundColor: "#f0f0f0" }}
                        />
                    </div>

                    <div className="form-group">
                        <label>Date *</label>
                        <input type="date" name="date" required value={formdata.date} onChange={hanldeEditChange} />
                    </div>

                    <div className="form-group">
                        <label>Check In *</label>
                        <input type="time" name="check_in" required value={formdata.check_in} onChange={hanldeEditChange} />
                    </div>

                    <div className="form-group">
                        <label>Check Out *</label>
                        <input type="time" name="check_out" required value={formdata.check_out} onChange={hanldeEditChange} />
                    </div>

                    <div className="form-group">
                        <label>Status *</label>
                        <select id="status" name="status" required value={formdata.status} onChange={hanldeEditChange}>
                            <option value="">Select</option>
                            <option value="present">Present</option>
                            <option value="absent">Absent</option>
                            <option value="late">Late</option>
                            <option value="half_day" >Half Day</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Notes  *</label>
                        <textarea name="notes" required value={formdata.notes} onChange={hanldeEditChange} />
                    </div>

                    <div align="center">
                        <button type="submit" className="btn">update</button>
                    </div>

                </form>

            </div>
        </div>
    );
};

export default EditAttendance;