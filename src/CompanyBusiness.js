
import React, { useState, useEffect } from 'react';

function CompanyBusiness() {

    const [businesses, setBusinesses] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch business data from MongoDB
    useEffect(() => {

        const fetchBusinesses = async () => {

            try {

                const response = await fetch(
                    'http://localhost:5000/api/businesses'
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Unable to fetch businesses');
                }

                setBusinesses(data.businesses || []);

            } catch (error) {

                console.log('Business Fetch Error:', error);

            } finally {

                setLoading(false);

            }

        };

        fetchBusinesses();

    }, []);

    return (

        <section className="business-section" id="businesses">

            <div className="business-heading">

                <p>OUR BUSINESS NETWORK</p>

                <h2>
                    Businesses We <span>Work With</span>
                </h2>

                <p>
                    Explore businesses and discover the services
                    and solutions they offer.
                </p>

            </div>

            <div className="business-container">

                {loading ? (

                    <p>Loading businesses...</p>

                ) : businesses.length === 0 ? (

                    <p>No businesses available.</p>

                ) : (

                    businesses.map((business) => (

                        <div className="business-card" key={business._id}>

                            <div className="business-image">

                                <img
                                    src={business.image}
                                    alt={business.businessName}
                                    loading="lazy"
                                />

                            </div>

                            <div className="business-info">

                                <p>{business.category}</p>

                                <h3>{business.businessName}</h3>

                                <p>{business.description}</p>

                                <span>{business.location}</span>

                            </div>

                        </div>

                    ))

                )}

            </div>

        </section>

    );

}

export default CompanyBusiness;
