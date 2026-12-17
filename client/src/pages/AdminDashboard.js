import React, { useEffect, useState } from "react";

function AdminDashboard() {
    const [resources, setResources] = useState([]);
    const [editId, setEditId] = useState(null);

    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("Women's Rights");
    const [description, setDescription] = useState("");
    const [contactNumber, setContactNumber] = useState("");
    const [websiteLink, setWebsiteLink] = useState("");

    const token = localStorage.getItem("adminToken");

    const fetchResources = () => {
        fetch("http://localhost:5000/api/resources")
            .then((response) => response.json())
            .then((data) => setResources(data.resources || []))
            .catch((error) => console.log(error));
    };

    useEffect(() => {
        fetchResources();
    }, []);

    const handleEdit = (resource) => {
        setEditId(resource._id);
        setTitle(resource.title);
        setCategory(resource.category);
        setDescription(resource.description);
        setContactNumber(resource.contactNumber || "");
        setWebsiteLink(resource.websiteLink || "");
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                `http://localhost:5000/api/resources/${editId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        title,
                        category,
                        description,
                        contactNumber,
                        websiteLink
                    })
                }
            );

            const data = await response.json();
            alert(data.message);

            if (data.success) {
                setEditId(null);
                fetchResources();
            }
        } catch (error) {
            alert("Update failed");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this resource?")) {
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:5000/api/resources/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();
            alert(data.message);

            if (data.success) {
                fetchResources();
            }
        } catch (error) {
            alert("Delete failed");
        }
    };

    return (
        <div className="container admin-dashboard">

            <h1>Admin Dashboard</h1>

            <div className="admin-header">
                <h2>Manage Resources</h2>

                <button
                    className="add-resource-btn"
                    onClick={() => window.location.href = "/add-resource"}
                >
                    + Add New Resource
                </button>
            </div>

            <p className="total-resources">
                Total Resources: {resources.length}
            </p>

            {editId && (
                <div className="register-form">
                    <h2>Edit Resource</h2>

                    <form onSubmit={handleUpdate}>
                        <input
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Title"
                            required
                        />

                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            <option>Women's Rights</option>
                            <option>Government Schemes</option>
                            <option>Helplines</option>
                            <option>Support Organizations</option>
                        </select>

                        <textarea
                            rows="6"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Description"
                            minLength="20"
                            required
                        />

                        <input
                            value={contactNumber}
                            onChange={(e) => setContactNumber(e.target.value)}
                            placeholder="Contact Number"
                        />

                        <input
                            value={websiteLink}
                            onChange={(e) => setWebsiteLink(e.target.value)}
                            placeholder="Website Link"
                        />

                        <button type="submit">Update Resource</button>

                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={() => setEditId(null)}
                        >
                            Cancel
                        </button>
                    </form>
                </div>
            )}

            <div className="resource-list">
                {resources.map((resource) => (
                    <div className="service-card" key={resource._id}>

                        <h3>{resource.title}</h3>

                        <p>{resource.category}</p>

                        <p>{resource.description}</p>

                        <div className="admin-actions">

                            <button
                                className="edit-btn"
                                onClick={() => handleEdit(resource)}
                            >
                                Edit
                            </button>

                            <button
                                className="delete-btn"
                                onClick={() => handleDelete(resource._id)}
                            >
                                Delete
                            </button>

                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
}

export default AdminDashboard;