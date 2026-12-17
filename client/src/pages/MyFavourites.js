import React, { useState, useEffect } from "react";

function MyFavourites() {
    const [favourites, setFavourites] = useState([]);
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("userToken");

    useEffect(() => {
        if (!token) {
            setLoading(false);
            return;
        }

        fetch("http://localhost:5000/api/favourites", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.success) {
                    setFavourites(data.favourites);
                }
                setLoading(false);
            })
            .catch((error) => {
                console.log(error);
                setLoading(false);
            });
    }, [token]);

    const removeFavourite = async (resourceId) => {
        try {
            const response = await fetch(
                `http://localhost:5000/api/favourites/${resourceId}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (data.success) {
                setFavourites(
                    favourites.filter(
                        (item) => item._id !== resourceId
                    )
                );
            }

            alert(data.message);
        } catch (error) {
            console.log(error);
            alert("Something went wrong!");
        }
    };

    if (!token) {
        return (
            <div className="container">
                <h2>Please login to view your favourites.</h2>
            </div>
        );
    }

    return (
        <div className="container">
            <h1>My Favourite Resources ❤️</h1>

            {loading ? (
                <p>Loading favourites...</p>
            ) : favourites.length === 0 ? (
                <p>No favourite resources added yet.</p>
            ) : (
                <div className="resource-list">
                    {favourites.map((resource) => (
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
                                onClick={() => removeFavourite(resource._id)}
                            >
                                ❤️ Remove Favourite
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default MyFavourites;