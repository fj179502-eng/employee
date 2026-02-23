 import React, { useState, useEffect } from "react";
import "./style/style.css";
import { useNavigate, useParams } from "react-router-dom";

const EditDepartment = () => {
    const { id } = useParams();
    const [department, setDepartment] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const [editDepartment, setEditDepartment] = useState(null);
    const [formData, setFormData] = useState({ dep_name: "", description: "" });


    useEffect(() => {
        const fetchDepartment = async (req, res) => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/department/department/${id}`, {
                    method: "GET",
                    headers: { Authorization: `Bearer ${token}` },
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Failed to fetch Department")
                }
                const dep = data;
                setEditDepartment(dep);
                setFormData({ dep_name: dep.dep_name, description: dep.description });
                setLoading(false);
            }
            catch (err) {
                console.error(err);
                setError(err.message || "Database Error");
            }
            finally {
                setLoading(false);
            }
        }
        fetchDepartment();
    }, [id]);

    

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/department/department/${editDepartment.dep_id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(formData),
            });

            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Faild To fetch Depatment");
            }
            setDepartment(prev => prev.map(dep => dep.dep_id == editDepartment.dep_id ? { ...dep, ...formData } : dep));
            setEditDepartment(null);
            alert("Department Update Successfuly");
            navigate("/view-department");

        }
        catch (err) {
            console.error(err);
            setError(err.message);
            alert("Server error", + err.message);
        }
    }



    return (
        <div className="container">
            <div className="home">
                {error && <div className="Server-error">{error}</div>}
                <h2 className="title">Update Department</h2>
                <form onSubmit={handleUpdate}>
                    <div className="form-group">
                        <label>Department Name *</label>
                        <input type="text" required name="dep_name" placeholder="Enter..." value={formData.dep_name} onChange={hanldeEditChange} />
                    </div>

                    <div className="form-group">
                        <label>Descriptions *</label>
                        <textarea required name="description" placeholder="Enter..." value={formData.description} onChange={hanldeEditChange}></textarea>

                    </div>
                    <br />
                    <div align="center">
                        <button type="submit" className="btn2">Update</button>
                    </div>
                    <p><br /></p>

                </form>
            </div>
        </div>
    )

}
export default EditDepartment;
