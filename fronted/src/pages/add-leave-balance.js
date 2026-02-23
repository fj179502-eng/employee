import React, { useState, useEffect } from "react";
import "./style/style.css";
import { useNavigate } from "react-router-dom";
const AddLeaveBalance = () => {
    const [empName, setEmpName] = useState("");
    const [year, setYear] = useState("");
    const [sickLeave, setSickLeave] = useState("");
    const [vacationLeave, setVacationLeave] = useState("");
    const [personalLeave, setPersonalLeave] = useState("");
    const navigate = useNavigate();
    const [user, setUser] = useState("");
    const [position, setPosition] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loggdInUser = JSON.parse(localStorage.getItem('user'));
        if (loggdInUser) {
            setEmpName(loggdInUser.name || "");
            setPosition(loggdInUser.role || "");
            setUser(loggdInUser.emp_id || loggdInUser.user_id || "");
        }
    }, [])

    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const body = { employee_id: user, year: year, sick_leave: sickLeave, vacation_leave: vacationLeave, personal_leave: personalLeave };
            const token = localStorage.getItem("token");
            const reuslt = await fetch(`http://localhost:5000/api/balance/balance`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(body),
            })
            const Data = await reuslt.json();
            if (reuslt.ok) {
                alert("Add Balance leave Successfully");
                navigate("/view-leave-balance");
            }
            else {
                alert(Data.err || Data.message || "Add Balance leave Failed");
            }
        }
        catch (err) {
            console.error(err);
            setError(err.message || "Connection Error")
        }
    }

    return (
        <div className="container">
            <div className="home">
                {error && <p className="error-message" style={{ color: "red", textAlign: "center" }} >{error}</p>}
                <form onSubmit={onSubmitForm}>
                    <div className="form-group">
                        <label>Emloyee Name  *</label>
                        <input type="text" value={empName} style={{ background: "#f0f0f0" }} />
                    </div>

                    <div className="form-group">
                        <label>Year *</label>
                        <input type="number" name="year" required value={year} onChange={(e) => setYear(e.target.value)} ></input>
                    </div>

                    <div className="form-group">
                        <label>Sick Leave *</label>
                        <input type="number" name="sick" required placeholder="Enter..." value={sickLeave} onChange={(e) => setSickLeave(e.target.value)} ></input>
                    </div>

                    <div className="form-group">
                        <label>Vacation Leave *</label>
                        <input type="number" name="vacation" required placeholder="Enter..." value={vacationLeave} onChange={(e) => setVacationLeave(e.target.value)} ></input>
                    </div>

                    <div className="form-group">
                        <label>Personal Leave *</label>
                        <input type="number" name="personal" required placeholder="Enter..." value={personalLeave} onChange={(e) => setPersonalLeave(e.target.value)} ></input>
                    </div>

                    <button type="submit" className="btn">Add</button>

                </form>
            </div>
        </div>
    );
};

export default AddLeaveBalance;