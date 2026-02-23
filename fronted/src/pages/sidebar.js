import React, { use, useState } from "react";
import "./style/style.css";
import { Link } from "react-router-dom";
import { FaRegCircle, FaUserCircle, FaTachometerAlt, FaSignOutAlt, FaUser, FaAccessibleIcon, FaLeaf, FaBalanceScale } from "react-icons/fa";

const Sidebaar = ({ sidebarOpen, setSidebarOpen }) => {
    const closeSidebar = () => {
        setSidebarOpen && setSidebarOpen(false);
    }
    const [isEmployeeOpen, setIsEmployeeOpen] = useState("");
    const [isDepartmentOpen, setIsDepartmentOpen] = useState("");
    const [isAttendanceOpen, setIsAttendanceOpen] = useState("");
    const [isLeaveRequestOpen, setIsLeaveRequestOpen] = useState("")
    const [isLeaveBalanceOpen, setIsLeaveBalanceOpen] = useState("");


    const toggleEmployee = () => {
        setIsEmployeeOpen(!isEmployeeOpen);
        setIsDepartmentOpen(false);
        setIsAttendanceOpen(false);
        setIsLeaveRequestOpen(false);
        setIsLeaveBalanceOpen(false);

    }
    const toggleDepartment = () => {
        setIsDepartmentOpen(!isDepartmentOpen);
        setIsEmployeeOpen(false);
        setIsAttendanceOpen(false);
        setIsLeaveRequestOpen(false);
        setIsLeaveBalanceOpen(false);

    }
    const toggleAttendance = () => {
        setIsAttendanceOpen(!isAttendanceOpen);
        setIsDepartmentOpen(false);
        setIsEmployeeOpen(false);
        setIsLeaveRequestOpen(false);
        setIsLeaveBalanceOpen(false);

    }
    const toggleLeaveRequest = () => {
        setIsLeaveRequestOpen(!isLeaveRequestOpen);
        setIsDepartmentOpen(false);
        setIsEmployeeOpen(false);
        setIsAttendanceOpen(false);
        setIsLeaveBalanceOpen(false);

    }
    const toggleLeaveBalance = () => {
        setIsLeaveBalanceOpen(!isLeaveBalanceOpen);
        setIsDepartmentOpen(false);
        setIsEmployeeOpen(false);
        setIsAttendanceOpen(false);
        setIsLeaveRequestOpen(false);

    }



    return (
        <>
            {sidebarOpen && <div className="sidebar-overlay" onClick={closeSidebar}></div>}
            <div className={`sidebar ${sidebarOpen ? "Open" : "clossed"}`}>
                <div className="sidebar-menu">
                    <div className="logo">
                        <img src="AdminLTELogo.png" alt="Loading.." />
                        <h2>EMS</h2>
                    </div>

                    <div className="menu-item">
                        <Link to="/dashboard" onClick={closeSidebar}> <span className="icon"> < FaTachometerAlt /></span>&nbsp; Dashboard </Link>
                    </div>

                    <div className="menu-item dropdown-toggle" onClick={toggleDepartment}>
                        <Link to="#" onClick={closeSidebar}> <span className="icon" ><FaSignOutAlt /> </span> &nbsp;Department </Link>
                    </div>

                    <div className={`dropdown-context ${isDepartmentOpen ? "open" : ""}`}>
                        {isDepartmentOpen && (
                            <>
                                <div className="dropdown-item">
                                    <Link to="/add-department" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span> &nbsp;Add Department </Link>
                                </div>

                                <div className="dropdown-item">
                                    <Link to="/view-department" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span> &nbsp;View Department </Link>
                                </div>

                            </>
                        )}

                    </div>

                    <div className="menu-item dropdown-toggle" onClick={toggleEmployee}>
                        <Link to="#" onClick={closeSidebar}> <span className="icon" ><FaUser /> </span> &nbsp;Employee </Link>
                    </div>

                    <div className={`dropdown-context ${isEmployeeOpen ? "open" : ""}`}>
                        {isEmployeeOpen && (
                            <>
                                <div className="dropdown-item">
                                    <Link to="/add-employee" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span> &nbsp;Add Employee </Link>
                                </div>

                                <div className="dropdown-item">
                                    <Link to="/view-employee" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span> &nbsp;View Employee </Link>
                                </div>

                            </>
                        )}

                    </div>

                    <div className="menu-item dropdown-toggle" onClick={toggleAttendance}>
                        <Link to="#" onClick={closeSidebar}> <span className="icon" ><FaAccessibleIcon /> </span> &nbsp;Attendance </Link>
                    </div>

                    <div className={`dropdown-context ${isAttendanceOpen ? "open" : ""}`}>
                        {isAttendanceOpen && (
                            <>
                                <div className="dropdown-item">
                                    <Link to="/add-attendance" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span> &nbsp;Add Attendance </Link>
                                </div>

                                <div className="dropdown-item">
                                    <Link to="/view-attendance" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span> &nbsp;View Attendance </Link>
                                </div>

                            </>
                        )}

                    </div>

                    <div className="menu-item dropdown-toggle" onClick={toggleLeaveRequest}>
                        <Link to="#" onClick={closeSidebar}> <span className="icon" ><FaLeaf /> </span> &nbsp;Leave Request </Link>
                    </div>

                    <div className={`dropdown-context ${isLeaveRequestOpen ? "open" : ""}`}>
                        {isLeaveRequestOpen && (
                            <>
                                <div className="dropdown-item">
                                    <Link to="/add-leave-request" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span> &nbsp;Add Leave Request </Link>
                                </div>

                                <div className="dropdown-item">
                                    <Link to="/view-leave-request" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span> &nbsp;View Leave Request </Link>
                                </div>

                            </>
                        )}

                    </div>


                    <div className="menu-item dropdown-toggle" onClick={toggleLeaveBalance}>
                        <Link to="#" onClick={closeSidebar}> <span className="icon" ><FaBalanceScale /> </span> &nbsp;Leave Balance </Link>
                    </div>

                    <div className={`dropdown-context ${isLeaveBalanceOpen ? "open" : ""}`}>
                        {isLeaveBalanceOpen && (
                            <>
                                <div className="dropdown-item">
                                    <Link to="/add-leave-balance" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span> &nbsp;Add Leave Balance </Link>
                                </div>

                                <div className="dropdown-item">
                                    <Link to="/view-leave-balance" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span> &nbsp;View Leave Balance </Link>
                                </div>

                            </>
                        )}

                    </div>





                </div>

            </div>
        </>

    )

}

export default Sidebaar;