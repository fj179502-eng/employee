import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "./style/style.css";

const EmplpoyeeProfile = () => {
    const { id } = useParams();
    const [Employee, setEmployee] = useState([]);
    const [Error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [depName, setDepName] = useState("loading...");
    const [description, setDescription] = useState("loading...");
    const [attendData, setAttendData] = useState("loading...");
    const [checkIn, setCheckIn] = useState("loading...");
    const [checkOut, setCheckOut] = useState("loading...");
    const [status1, setStatus1] = useState("loading...")
    const [notes, setNotes] = useState("loading...")
    const [leaveType, setLeaveType] = useState("loading...");
    const [startData, setStartData] = useState("loading...");
    const [endData, setEndData] = useState("loading...");
    const [day, setday] = useState("loading...");
    const [reason, setReason] = useState("loading...");
    const [status2, setStatus2] = useState("loading...");
    const [approved, setApproved] = useState("loading...");
    const [year, setYear] = useState("loading...");
    const [sickLeave, setSickLeave] = useState("loading...");
    const [vacationLeave, setVacationLeave] = useState("loading...");
    const [personalLeave, setPersonalLeave] = useState("loading...");

    useEffect(() => {
        const fetchEmployee = async (req, res) => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/employee/employee/${id}`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
                const empData = await result.json();
                if (!result.ok) {
                    throw new Error(empData.message || "Faild To fetch Emplpoyee");
                }
                setEmployee(empData);

                if (empData.department_id) {
                    const result = await fetch(`http://localhost:5000/api/department/department`, {
                        headers: { Authorization: `Bearer ${token}` }
                    })
                    const depData = await result.json();
                    if (result.ok && Array.isArray(depData)) {

                        const dept = depData.find(d => String(d.dep_id) === String(empData.department_id));
                        setDepName(dept ? dept.dep_name : "N/A");
                        setDescription(dept ? dept.description : "N/A")
                    }
                    else {
                        setDepName("N/A");
                        setDescription("N/A")
                    }

                }

                if (empData.emp_id) {
                    const result = await fetch(`http://localhost:5000/api/attendance/attendance`, {
                        headers: { Authorization: `Bearer ${token}` }
                    });

                    const attendList = await result.json();

                    if (result.ok && Array.isArray(attendList)) {

                        const a = attendList.find(x => String(x.employee_id) === String(empData.emp_id));

                        setAttendData(a?.date || "N/A");
                        setCheckIn(a?.check_in || a?.checkIn || a?.checkin || "N/A");
                        setCheckOut(a?.check_out || a?.checkOut || a?.checkout || "N/A");
                        setStatus1(a?.status || "N/A");
                        setNotes(a?.notes || "N/A");

                    } else {
                        setAttendData("N/A");
                        setCheckIn("N/A");
                        setCheckOut("N/A");
                        setStatus1("N/A");
                        setNotes("N/A");
                    }
                }

                if (empData.emp_id) {
                    const result = await fetch(`http://localhost:5000/api/request/request`, {
                        headers: { Authorization: `Bearer ${token}` }
                    });

                    const DataRequest = await result.json();

                    if (result.ok && Array.isArray(DataRequest)) {

                        const r = DataRequest.find(x => String(x.employee_id) === String(empData.emp_id));

                        setLeaveType(r?.leave_type || "N/A");
                        setStartData(r?.start_date || r?.startDate || "N/A");
                        setEndData(r?.end_date || r?.endDate || "N/A");
                        setday(r?.days || r?.day || "N/A");
                        setReason(r?.reason || "N/A");
                        setStatus2(r?.status || "N/A");
                        setApproved(r?.approved_at || "N/A");



                    } else {
                        setLeaveType("N/A");
                        setStartData("N/A");
                        setEndData("N/A");
                        setday("N/A");
                        setReason("N/A");
                        setStatus2("N/A");
                        setApproved("N/A");
                    }
                }

                if (empData.emp_id) {
                    const result = await fetch(`http://localhost:5000/api/balance/balance`, {
                        headers: { Authorization: `Bearer ${token}` }
                    });

                    const balanceData = await result.json();

                    if (result.ok) {

                        const b = Array.isArray(balanceData)
                            ? balanceData.find(x => String(x.employee_id) === String(empData.emp_id))
                            : balanceData;

                        setYear(b?.year || "N/A");
                        setSickLeave(b?.sick_leave || b?.sickLeave || "N/A");
                        setVacationLeave(b?.vacation_leave || b?.vacationLeave || "N/A");
                        setPersonalLeave(b?.personal_leave || b?.personalLeave || "N/A");

                    } else {
                        setYear("N/A");
                        setSickLeave("N/A");
                        setVacationLeave("N/A");
                        setPersonalLeave("N/A");
                    }
                }




            }
            catch (err) {
                console.error(err);
                setError("Connection Error", err.message);
            }
            finally {
                setLoading(false)
            }
        }
        if (id) {
            fetchEmployee();
        }
    }, [id]);

    if (loading) return (
        <div className="container">
            <div className="home1" style={{ textAlign: "center", padding: "50px" }}>
                <div className="loader">Profile Loading...</div>
            </div>
        </div>
    )
    if (Error) return (
        <div className="container">
            <div className="home1" style={{ textAlign: "center", padding: "50px" }}>
                <h3>Error</h3>
                <p>{Error}</p>
                <button className="btn" onClick={() => window.location.reload()}>Retry</button>
            </div>
        </div>
    )
    if (!Employee) {
        <div className="container">
            <div className="home1" style={{ textAlign: 'center', padding: '50px' }}>
                <h3>Employee Not Found</h3>
            </div>
        </div>
    }

    return (

        <div className="container">
            <div className="home1">
                <h3 className="title">Employee Profile</h3>

                <table>
                    <tr>
                        <td>
                            <table className="table">
                                <h2 style={{ color: "blue", borderBottom: "1px solid blue" }}>Information</h2>
                                <tr>
                                    <td>Emp Name: </td>
                                    <td>{Employee.emp_name}</td>
                                </tr>

                                <tr>
                                    <td>Employee Code:</td>
                                    <td>{Employee.employee_code}</td>
                                </tr>

                                <tr>
                                    <td>Position :</td>
                                    <td>{Employee.postion}</td>
                                </tr>
                                <tr>
                                    <td>Salary :</td>
                                    <td>{Employee.salary}</td>
                                </tr>
                                <tr>
                                    <td>Join Data :</td>
                                    <td>{Employee.join_date}</td>
                                </tr>

                                <tr>
                                    <td>Status :</td>
                                    <td>{Employee.status}</td>
                                </tr>

                                <tr>
                                    <td>Mobile Number :</td>
                                    <td>{Employee.phone}</td>
                                </tr>

                                <tr>
                                    <td>Address :</td>
                                    <td>{Employee.address}</td>
                                </tr>

                                <h2 style={{ color: "blue", borderBottom: "1px solid blue" }}>Department</h2>

                                <tr>
                                    <td>Department :</td>
                                    <td>{depName} </td>
                                </tr>

                                <tr>
                                    <td>Description :</td>
                                    <td>{description}</td>
                                </tr>

                                <h2 style={{ color: "blue", borderBottom: "1px solid blue" }}>Attendance</h2>
                                <tr>
                                    <td>attendance Data :</td>
                                    <td>{attendData}</td>
                                </tr>

                                <tr>
                                    <td>Check In :</td>
                                    <td>{checkIn}</td>
                                </tr>

                                <tr>
                                    <td>Check Out :</td>
                                    <td>{checkOut}</td>
                                </tr>




                            </table>
                        </td>

                        <td>
                            <table className="table">
                                <tr>
                                    <td>Attendance Status  :</td>
                                    <td>{status1}</td>
                                </tr>
                                <tr>
                                    <td>Notes :</td>
                                    <td>{notes}</td>
                                </tr>
                                <h2 style={{ color: "blue", borderBottom: "1px solid blue" }}>Request</h2>
                                <tr>
                                    <td>Leave Type</td>
                                    <td>{leaveType}</td>
                                </tr>
                                <tr>
                                    <td>Start Date</td>
                                    <td>{startData}</td>
                                </tr>
                                <tr>
                                    <td>End Date</td>
                                    <td>{endData}</td>
                                </tr>
                                <tr>
                                    <td>Day</td>
                                    <td>{day}</td>
                                </tr>
                                <tr>
                                    <td>Reason</td>
                                    <td>{reason}</td>
                                </tr>
                                <tr>
                                    <td>Status</td>
                                    <td>{status2}</td>
                                </tr>
                                <tr>
                                    <td>Approved</td>
                                    <td>{approved}</td>
                                </tr>

                                <h2 style={{ color: "blue", borderBottom: "1px solid blue" }}>Balance</h2>

                                <tr>
                                    <td>Year</td>
                                    <td>{year}</td>
                                </tr>
                                <tr>
                                    <td>Sick Leave</td>
                                    <td>{sickLeave}</td>
                                </tr>
                                <tr>
                                    <td>Vacation Leave</td>
                                    <td>{vacationLeave}</td>
                                </tr>
                                <tr>
                                    <td>Personal Leave</td>
                                    <td>{personalLeave}</td>
                                </tr>


                            </table>
                        </td>

                    </tr>
                </table>

            </div>
        </div >

    )


}
export default EmplpoyeeProfile;