
import React, { useEffect, useState } from 'react';
import './ManageInquiries.css';

export default function ManageInquiries() {

  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [updating, setUpdating] = useState(false);

  // Fetch all inquiries
  const fetchInquiries = async () => {
    try {
      setLoading(true);
      setError('');

      const token = localStorage.getItem('adminToken');

      const response = await fetch(
        'http://localhost:5000/api/admin/inquiries',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to fetch inquiries');
      }

      setInquiries(data.inquiries || []);

    } catch (error) {
      console.error('Inquiry Error:', error);
      setError(error.message);

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  // Update inquiry status
  const updateStatus = async (id, status) => {
    try {
      setUpdating(true);

      const token = localStorage.getItem('adminToken');

      const response = await fetch(
        `http://localhost:5000/api/admin/inquiries/${id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to update status');
      }

      setInquiries((previousInquiries) =>
        previousInquiries.map((inquiry) =>
          inquiry._id === id ? data.inquiry : inquiry
        )
      );

      if (selectedInquiry?._id === id) {
        setSelectedInquiry(data.inquiry);
      }

      alert('Inquiry status updated successfully!');

    } catch (error) {
      console.error('Status Update Error:', error);
      alert(error.message);

    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="dashboard-content manage-inquiries">

      <section className="dashboard-section">

        <div className="section-title">
          <div>
            <h2>Manage Inquiries</h2>
            <p>View and manage messages received from your website.</p>
          </div>

          <span>Total Inquiries: {inquiries.length}</span>
        </div>

        {loading ? (
          <p className="inquiry-message">Loading inquiries...</p>
        ) : error ? (
          <p className="inquiry-error">{error}</p>
        ) : inquiries.length === 0 ? (
          <p className="inquiry-message">No inquiries received yet.</p>
        ) : (

          <div className="inquiry-table-wrapper">
            <table className="inquiry-table">

              <thead>
                <tr>
                  <th>SR. NO.</th>
                  <th>NAME</th>
                  <th>EMAIL</th>
                  <th>SUBJECT</th>
                  <th>DATE</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {inquiries.map((inquiry, index) => (
                  <tr key={inquiry._id}>

                    <td>{index + 1}</td>
                    <td>{inquiry.fullName}</td>
                    <td>{inquiry.email}</td>
                    <td>{inquiry.subject}</td>

                    <td>
                      {new Date(inquiry.createdAt).toLocaleDateString()}
                    </td>

                    <td>
                      <span className={`inquiry-status ${(inquiry.status || 'New').toLowerCase()}`}>
                        {inquiry.status || 'New'}
                      </span>
                    </td>

                    <td>
                      <button
                        className="view-inquiry-btn"
                        onClick={() => setSelectedInquiry(inquiry)}
                      >
                        View Details
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}

      </section>

      {/* Inquiry Details Popup */}
      {selectedInquiry && (
        <div
          className="inquiry-modal-overlay"
          onClick={() => setSelectedInquiry(null)}
        >
          <div
            className="inquiry-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="inquiry-modal-header">
              <div>
                <h2>Inquiry Details</h2>
                <p>Complete customer message</p>
              </div>

              <button
                className="close-inquiry-modal"
                onClick={() => setSelectedInquiry(null)}
              >
                ×
              </button>
            </div>

            <div className="inquiry-detail-item">
              <label>Full Name</label>
              <p>{selectedInquiry.fullName}</p>
            </div>

            <div className="inquiry-detail-item">
              <label>Email Address</label>
              <p>{selectedInquiry.email}</p>
            </div>

            <div className="inquiry-detail-item">
              <label>Subject</label>
              <p>{selectedInquiry.subject}</p>
            </div>

            <div className="inquiry-detail-item">
              <label>Message</label>
              <p className="inquiry-full-message">
                {selectedInquiry.message}
              </p>
            </div>

            <div className="inquiry-detail-item">
              <label>Received Date</label>
              <p>
                {new Date(selectedInquiry.createdAt).toLocaleString()}
              </p>
            </div>

            <div className="inquiry-detail-item">
              <label>Inquiry Status</label>

              <select
                value={selectedInquiry.status || 'New'}
                disabled={updating}
                onChange={(e) =>
                  updateStatus(selectedInquiry._id, e.target.value)
                }
              >
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
              </select>
            </div>

            <button
              className="close-details-btn"
              onClick={() => setSelectedInquiry(null)}
            >
              Close Details
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
