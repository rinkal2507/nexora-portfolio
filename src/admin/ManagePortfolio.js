
import React, { useState, useEffect } from 'react';

export default function ManagePortfolio() {

  const [portfolios, setPortfolios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    client: '',
    category: '',
    description: '',
    image: '',
    technology: ''
  });

  const token = localStorage.getItem('adminToken');

  // Fetch portfolios from MongoDB
  const fetchPortfolios = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        'http://localhost:5000/api/admin/portfolios',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to fetch portfolios');
      }

      setPortfolios(data.portfolios || []);

    } catch (error) {
      console.log('Portfolio Error:', error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPortfolios();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Open Add Form
  const handleAdd = () => {
    setEditId(null);

    setFormData({
      title: '',
      client: '',
      category: '',
      description: '',
      image: '',
      technology: ''
    });

    setShowForm(true);
  };

  // Open Edit Form
  const handleEdit = (portfolio) => {
    setEditId(portfolio._id);

    setFormData({
      title: portfolio.title || '',
      client: portfolio.client || '',
      category: portfolio.category || '',
      description: portfolio.description || '',
      image: portfolio.image || '',
      technology: portfolio.technology || ''
    });

    setShowForm(true);
  };

  // Save Portfolio
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editId
        ? `http://localhost:5000/api/admin/portfolios/${editId}`
        : 'http://localhost:5000/api/admin/portfolios';

      const response = await fetch(url, {
        method: editId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to save portfolio');
      }

      alert(data.message || 'Portfolio saved successfully!');

      setShowForm(false);
      fetchPortfolios();

    } catch (error) {
      console.log('Save Portfolio Error:', error);
      alert(error.message);
    }
  };

  // Delete Portfolio
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this portfolio?'
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/portfolios/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete portfolio');
      }

      alert('Portfolio deleted successfully!');
      fetchPortfolios();

    } catch (error) {
      console.log('Delete Portfolio Error:', error);
      alert(error.message);
    }
  };

  return (
    <div className="dashboard-content">

      <section className="dashboard-section">

        <div className="section-title">
          <div>
            <h2>Manage Portfolio</h2>
            <p>Add, edit and manage your portfolio projects.</p>
          </div>

          <button onClick={handleAdd}>
            + Add Portfolio
          </button>
        </div>

        {/* Add / Edit Form */}
        {showForm && (
          <div className="portfolio-form-wrapper">

            <h3>{editId ? 'Edit Portfolio' : 'Add New Portfolio'}</h3>

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="title"
                placeholder="Project Title"
                value={formData.title}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="client"
                placeholder="Client Name"
                value={formData.client}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="category"
                placeholder="Category"
                value={formData.category}
                onChange={handleChange}
                required
              />

              <textarea
                name="description"
                placeholder="Project Description"
                value={formData.description}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="image"
                placeholder="Project Image URL"
                value={formData.image}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="technology"
                placeholder="Technology (React, CSS, JavaScript)"
                value={formData.technology}
                onChange={handleChange}
              />

              <div className="portfolio-form-buttons">

                <button type="submit">
                  {editId ? 'Update Portfolio' : 'Save Portfolio'}
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

              </div>

            </form>
          </div>
        )}

        {/* Portfolio Table */}
        <div className="inquiry-table-wrapper">

          <table className="inquiry-table">

            <thead>
              <tr>
                <th>IMAGE</th>
                <th>PROJECT TITLE</th>
                <th>CLIENT</th>
                <th>CATEGORY</th>
                <th>TECHNOLOGY</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>

              {loading ? (
                <tr>
                  <td colSpan="6">Loading portfolios...</td>
                </tr>
              ) : portfolios.length === 0 ? (
                <tr>
                  <td colSpan="6">No portfolio projects found.</td>
                </tr>
              ) : (
                portfolios.map((portfolio) => (

                  <tr key={portfolio._id}>

                    <td>
                      <img
                        src={portfolio.image}
                        alt={portfolio.title}
                        width="65"
                        height="45"
                        style={{
                          objectFit: 'cover',
                          borderRadius: '6px'
                        }}
                      />
                    </td>

                    <td>{portfolio.title}</td>

                    <td>{portfolio.client}</td>

                    <td>{portfolio.category}</td>

                    <td>{portfolio.technology}</td>

                    <td>
                      <button onClick={() => handleEdit(portfolio)}>
                        Edit
                      </button>

                      <button onClick={() => handleDelete(portfolio._id)}>
                        Delete
                      </button>
                    </td>

                  </tr>

                ))
              )}

            </tbody>

          </table>

        </div>

      </section>

    </div>
  );
}
