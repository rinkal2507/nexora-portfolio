
import React, { useState, useEffect } from 'react';

export default function ManageBusiness() {

  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    businessName: '',
    category: '',
    description: '',
    image: '',
    location: ''
  });

  const token = localStorage.getItem('adminToken');

  // Fetch Businesses
  const fetchBusinesses = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        'http://localhost:5000/api/admin/businesses',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to fetch businesses');
      }

      setBusinesses(data.businesses || []);

    } catch (error) {
      console.log('Business Fetch Error:', error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBusinesses();
  }, []);

  // Handle Input Changes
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
      businessName: '',
      category: '',
      description: '',
      image: '',
      location: ''
    });

    setShowForm(true);
  };

  // Open Edit Form
  const handleEdit = (business) => {
    setEditId(business._id);

    setFormData({
      businessName: business.businessName || '',
      category: business.category || '',
      description: business.description || '',
      image: business.image || '',
      location: business.location || ''
    });

    setShowForm(true);
  };

  // Save Business
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editId
        ? `http://localhost:5000/api/admin/businesses/${editId}`
        : 'http://localhost:5000/api/admin/businesses';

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
        throw new Error(data.message || 'Unable to save business');
      }

      alert(data.message || 'Business saved successfully!');

      setShowForm(false);
      fetchBusinesses();

    } catch (error) {
      console.log('Save Business Error:', error);
      alert(error.message);
    }
  };

  // Delete Business
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this business?'
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/businesses/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete business');
      }

      alert('Business deleted successfully!');
      fetchBusinesses();

    } catch (error) {
      console.log('Delete Business Error:', error);
      alert(error.message);
    }
  };

  return (
    <div className="dashboard-content">

      <section className="dashboard-section">

        <div className="section-title">

          <div>
            <h2>Manage Businesses</h2>
            <p>Add, edit and manage your business records.</p>
          </div>

          <button onClick={handleAdd}>
            + Add Business
          </button>

        </div>

        {/* Add / Edit Form */}
        {showForm && (

          <div className="portfolio-form-wrapper">

            <h3>{editId ? 'Edit Business' : 'Add New Business'}</h3>

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="businessName"
                placeholder="Business Name"
                value={formData.businessName}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="category"
                placeholder="Business Category"
                value={formData.category}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="location"
                placeholder="Business Location"
                value={formData.location}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="image"
                placeholder="Business Image URL"
                value={formData.image}
                onChange={handleChange}
                required
              />

              <textarea
                name="description"
                placeholder="Business Description"
                value={formData.description}
                onChange={handleChange}
                required
              />

              <div className="portfolio-form-buttons">

                <button type="submit">
                  {editId ? 'Update Business' : 'Save Business'}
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

        {/* Business Table */}
        <div className="inquiry-table-wrapper">

          <table className="inquiry-table">

            <thead>
              <tr>
                <th>IMAGE</th>
                <th>BUSINESS NAME</th>
                <th>CATEGORY</th>
                <th>LOCATION</th>
                <th>DESCRIPTION</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>

              {loading ? (

                <tr>
                  <td colSpan="6">Loading businesses...</td>
                </tr>

              ) : businesses.length === 0 ? (

                <tr>
                  <td colSpan="6">No businesses found.</td>
                </tr>

              ) : (

                businesses.map((business) => (

                  <tr key={business._id}>

                    <td>
                      <img
                        src={business.image}
                        alt={business.businessName}
                        width="65"
                        height="45"
                        style={{
                          objectFit: 'cover',
                          borderRadius: '6px'
                        }}
                      />
                    </td>

                    <td>{business.businessName}</td>

                    <td>{business.category}</td>

                    <td>{business.location}</td>

                    <td>{business.description}</td>

                    <td>
                      <button onClick={() => handleEdit(business)}>
                        Edit
                      </button>

                      <button onClick={() => handleDelete(business._id)}>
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
