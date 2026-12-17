import React, { useState } from "react";

function AddResource() {
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("Women's Rights");
    const [description, setDescription] = useState("");
    const [contactNumber, setContactNumber] = useState("");
    const [websiteLink, setWebsiteLink] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                "http://localhost:5000/api/resources",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${localStorage.getItem("adminToken")}`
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

            setMessage(data.message);

            if (data.success) {
                setTitle("");
                setDescription("");
                setContactNumber("");
                setWebsiteLink("");
            }
        } catch (error) {
            setMessage("Failed to add resource");
        }
    };

    return (
        <div className="container register-form">
            <h1>Add New Resource</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Resource Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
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
                    placeholder="Enter Description (minimum 20 characters)"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    minLength="40"
                    rows="8"
                    required
                />

                <input
                    type="text"
                    placeholder="Contact Number"
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                />

                <input
                    type="url"
                    placeholder="Website Link"
                    value={websiteLink}
                    onChange={(e) => setWebsiteLink(e.target.value)}
                />

                <button type="submit">Add Resource</button>
            </form>

            {message && <p>{message}</p>}
        </div>
    );
}

export default AddResource;