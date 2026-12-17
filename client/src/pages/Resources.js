import React, { useState, useEffect } from "react";

function Resources() {
    const [resources, setResources] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [loading, setLoading] = useState(true);
    const [favourites, setFavourites] = useState([]);

    const token = localStorage.getItem("userToken");

    // Get All Resources
    useEffect(() => {
        fetch("http://localhost:5000/api/resources")
            .then((response) => response.json())
            .then((data) => {
                setResources(data.resources || []);
                setLoading(false);
            })
            .catch((error) => {
                console.log(error);
                setLoading(false);
            });
    }, []);

    // Get User Favourites
    useEffect(() => {
        if (token) {
            fetch("http://localhost:5000/api/favourites", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
                .then((response) => response.json())
                .then((data) => {
                    if (data.success) {
                        setFavourites(
                            data.favourites.map((item) => item._id)
                        );
                    }
                })
                .catch((error) => console.log(error));
        }
    }, [token]);

    // Add or Remove Favourite
    const handleFavourite = async (resourceId) => {
        if (!token) {
            alert("Please login to add favourites!");
            return;
        }

        const isFavourite = favourites.includes(resourceId);

        try {
            const response = await fetch(
                `http://localhost:5000/api/favourites/${resourceId}`,
                {
                    method: isFavourite ? "DELETE" : "POST",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (data.success) {
                if (isFavourite) {
                    setFavourites(
                        favourites.filter((id) => id !== resourceId)
                    );
                } else {
                    setFavourites([...favourites, resourceId]);
                }
            }

            alert(data.message);

        } catch (error) {
            console.log(error);
            alert("Something went wrong!");
        }
    };

    // Search and Category Filter
    const filteredResources = resources.filter((resource) => {
        const matchesSearch = resource.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            category === "All" || resource.category === category;

        return matchesSearch && matchesCategory;
    });

    return (
        <div className="container">

            <h1>Women's Support Resources</h1>

            <p>
                Find useful information, support and services for women.
            </p>

            {/* Search and Category Filter */}
            <div className="filter-section">

                <input
                    type="text"
                    placeholder="Search resources..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="All">Select Category</option>
                    <option value="Women's Rights">Women's Rights</option>
                    <option value="Government Schemes">Government Schemes</option>
                    <option value="Helplines">Helplines</option>
                    <option value="Support Organizations">
                        Support Organizations
                    </option>
                </select>

            </div>

            {/* Resources List */}
            {loading ? (
                <p>Loading resources...</p>
            ) : filteredResources.length === 0 ? (
                <p>No resources found.</p>
            ) : (
                <div className="resource-list">

                    {filteredResources.map((resource) => (
                        <div className="service-card" key={resource._id}>

                            <h3>{resource.title}</h3>

                            <p>
                                <strong>Category:</strong> {resource.category}
                            </p>

                            <p>{resource.description}</p>

                            {resource.contactNumber && (
                                <p>
                                    <strong>Contact:</strong>{" "}
                                    {resource.contactNumber}
                                </p>
                            )}

                            {resource.websiteLink && (
                                <a
                                    href={resource.websiteLink}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    Visit Website
                                </a>
                            )}

                            <button
                                className="favourite-button"
                                onClick={() =>
                                    handleFavourite(resource._id)
                                }
                            >
                                {favourites.includes(resource._id)
                                    ? "❤️ Remove Favourite"
                                    : "♡ Add Favourite"}
                            </button>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default Resources;