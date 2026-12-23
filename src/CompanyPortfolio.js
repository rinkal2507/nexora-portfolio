
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function CompanyPortfolio() {

  const [activeFilter, setActiveFilter] = useState('All');
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch portfolio data from MongoDB
  useEffect(() => {

    const fetchPortfolios = async () => {
      try {

        const response = await fetch(
          'http://localhost:5000/api/portfolios'
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Unable to fetch portfolios');
        }

        setProjects(data.portfolios || []);

      } catch (error) {
        console.log('Portfolio Fetch Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolios();

  }, []);

  const categories = [
    'All',
    ...new Set(projects.map(project => project.category))
  ];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  return (

    <section className="portfolio-page">

      {/* Portfolio Heading */}
      <div className="portfolio-heading">

        <p>OUR CREATIVE WORK</p>

        <h1>
          Explore Our <span>Portfolio</span>
        </h1>

        <p>
          Discover our latest projects, creative ideas
          and digital experiences.
        </p>

      </div>

      {/* Filter Buttons */}
      <div className="portfolio-filters">

        {categories.map(category => (

          <button
            key={category}
            className={activeFilter === category ? 'active' : ''}
            onClick={() => setActiveFilter(category)}
          >
            {category}
          </button>

        ))}

      </div>

      {/* Projects Grid */}
      <div className="portfolio-grid">

        {loading ? (

          <p>Loading portfolio projects...</p>

        ) : filteredProjects.length === 0 ? (

          <p>No portfolio projects available.</p>

        ) : (

          filteredProjects.map(project => (

            <div className="portfolio-card" key={project._id}>

              <Link
                to={`/portfolio/${project._id}`}
                className="portfolio-link"
              >

                <div className="portfolio-image">

                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    width="600"
                    height="400"
                  />

                </div>

                <div className="portfolio-info">

                  <p>{project.category}</p>

                  <h3>{project.title}</h3>

                  <span>View Details →</span>

                </div>

              </Link>

            </div>

          ))

        )}

      </div>

    </section>

  );

}

export default CompanyPortfolio;
