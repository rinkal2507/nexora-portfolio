
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function CompanyDetails() {

    const { id } = useParams();

    const [company, setCompany] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch selected portfolio from MongoDB
    useEffect(() => {

        const fetchCompanyDetails = async () => {

            try {

                setLoading(true);
                setError('');

                const response = await fetch(
                    `http://localhost:5000/api/portfolios/${id}`
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || 'Unable to fetch project details'
                    );
                }

                setCompany(data.portfolio);

            } catch (error) {

                console.log('Company Details Error:', error);
                setError(error.message);

            } finally {

                setLoading(false);

            }

        };

        fetchCompanyDetails();

    }, [id]);

    // Loading Message
    if (loading) {
        return (
            <section className="company-details">
                <h2>Loading project details...</h2>
            </section>
        );
    }

    // Error Message
    if (error || !company) {
        return (
            <section className="company-details">
                <h2>{error || 'Company not found'}</h2>

                <Link to="/portfolio" className="back-link">
                    ← Back to Portfolio
                </Link>
            </section>
        );
    }

    return (

        <section className="company-details">

            <Link to="/portfolio" className="back-link">
                ← Back to Portfolio
            </Link>

            {/* Project Header */}
            <div className="company-details-header">

                <p>{company.category}</p>

                <h1>{company.title}</h1>

                <h3>Client: {company.client}</h3>

            </div>

            {/* Main Image */}
            <div className="company-details-image">

                <img
                    src={company.image}
                    alt={`${company.title} project preview`}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    width="1200"
                    height="700"
                />

            </div>

            <div className="company-details-content">

                {/* 01 Overview */}
                <div className="details-section">

                    <span>01 / OVERVIEW</span>

                    <h2>About the Project</h2>

                    <p>{company.description}</p>

                </div>

                {/* 02 Challenge */}
                {company.challenge && (

                    <div className="details-section">

                        <span>02 / THE CHALLENGE</span>

                        <h2>The Client Problem</h2>

                        <p>{company.challenge}</p>

                    </div>

                )}

                {/* 03 Solution */}
                {company.solution && (

                    <div className="details-section">

                        <span>03 / OUR SOLUTION</span>

                        <h2>Our Approach & Solution</h2>

                        <p>{company.solution}</p>

                    </div>

                )}

                {/* 04 Solution Architecture */}
                {company.architecture?.length > 0 && (

                    <div className="details-section">

                        <span>04 / SOLUTION ARCHITECTURE</span>

                        <h2>How the Project Works</h2>

                        <div className="architecture-grid">

                            {company.architecture.map((item, index) => (

                                <div
                                    className="architecture-card"
                                    key={index}
                                >

                                    <span>
                                        {String(index + 1).padStart(2, '0')}
                                    </span>

                                    <p>{item}</p>

                                </div>

                            ))}

                        </div>

                    </div>

                )}

                {/* 05 Gallery */}
                {company.gallery?.length > 0 && (

                    <div className="details-section">

                        <span>05 / PROJECT GALLERY</span>

                        <h2>Project Screenshots</h2>

                        <div className="case-gallery">

                            {company.gallery.map((img, index) => (

                                <div
                                    className="gallery-item"
                                    key={index}
                                >

                                    <img
                                        src={img}
                                        alt={`${company.title} screenshot ${index + 1}`}
                                        loading="lazy"
                                        decoding="async"
                                        width="600"
                                        height="400"
                                    />

                                </div>

                            ))}

                        </div>

                    </div>

                )}

                {/* 06 Services */}
                {company.services && (

                    <div className="details-section">

                        <span>06 / SERVICES</span>

                        <h2>Services Provided</h2>

                        <p>{company.services}</p>

                    </div>

                )}

                {/* 07 Features */}
                {company.features?.length > 0 && (

                    <div className="details-section">

                        <span>07 / FEATURES</span>

                        <h2>Key Features</h2>

                        <div className="case-features">

                            {company.features.map((feature, index) => (

                                <div
                                    className="case-feature"
                                    key={index}
                                >

                                    <span>
                                        {String(index + 1).padStart(2, '0')}
                                    </span>

                                    <h3>{feature}</h3>

                                </div>

                            ))}

                        </div>

                    </div>

                )}

                {/* 08 Technology */}
                {company.technology && (

                    <div className="details-section">

                        <span>08 / TECHNOLOGY</span>

                        <h2>Technologies Used</h2>

                        <p>{company.technology}</p>

                    </div>

                )}

                {/* 09 Results */}
                {company.result && (

                    <div className="details-section">

                        <span>09 / RESULTS</span>

                        <h2>Project Results</h2>

                        <p>{company.result}</p>

                    </div>

                )}

                {/* 10 Live Project */}
                {company.liveLink && (

                    <div className="details-section live-project-section">

                        <span>10 / LIVE PROJECT</span>

                        <h2>Explore the Live Project</h2>

                        <p>
                            Visit the project and explore its design and features.
                        </p>

                        <a
                            href={company.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="live-project-btn"
                        >
                            View Live Project ↗
                        </a>

                    </div>

                )}

            </div>

            {/* Bottom Section */}
            <div className="case-bottom">

                <h2>Have a Project in Mind?</h2>

                <p>Let's create something amazing together.</p>

                <Link to="/contact">
                    Let's Talk →
                </Link>

            </div>

        </section>

    );

}

export default CompanyDetails;
