// src/pages/Events.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../components/context/authContext.js';
import { getEvents, createEvent, updateEvent, deleteEvent } from '../services/eventServices';
import '../styles/Events.css';
import '../styles/PageTransition.css';

const Events = () => {
  const [events, setEvents] = useState([]);
  const { isAdmin } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    date: '',
    image_url: '',
    posted_by: ''
  });

  // Fetch events from backend
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await getEvents();
        setEvents(data);
      } catch (error) {
        console.error('Error fetching events:', error);
      }
    };
    fetchEvents();
  }, []);

  // Handle input fields
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle create or update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingEvent) {
        const updated = await updateEvent(editingEvent.id, formData);
        const updatedEvent = updated.event ?? updated;
        setEvents(events.map((ev) => (ev.id === editingEvent.id ? updatedEvent : ev)));
      } else {
        const created = await createEvent(formData);
        const createdEvent = created.event ?? created;
        setEvents([createdEvent, ...events]);
      }
      handleCancel();
    } catch (error) {
      console.error('Error saving event:', error);
    }
  };

  // Handle edit
  const handleEdit = (event) => {
    setEditingEvent(event);
    setFormData({
      title: event.title ?? '',
      content: event.content ?? '',
      date: event.date ? event.date.split('T')[0] : '',
      image_url: event.image_url ?? '',
      posted_by: event.posted_by ?? ''
    });
    setShowForm(true);
  };

  // Confirmation modal state
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmEvent, setConfirmEvent] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Open the confirmation modal for the provided event
  const handleDelete = (eventObj) => {
    setConfirmEvent(eventObj);
    setConfirmOpen(true);
  };

  // Perform delete after confirmation
  const confirmDelete = async () => {
    if (!confirmEvent) return;
    setIsDeleting(true);
    try {
      await deleteEvent(confirmEvent.id);
      setEvents((prev) => prev.filter((ev) => ev.id !== confirmEvent.id));
      setConfirmOpen(false);
      setConfirmEvent(null);
    } catch (error) {
      console.error('Error deleting event:', error);
      // keep modal open so admin can retry or cancel
    } finally {
      setIsDeleting(false);
    }
  };

  const closeConfirm = () => {
    if (isDeleting) return; // avoid closing while deleting
    setConfirmOpen(false);
    setConfirmEvent(null);
  };

  // Reset form
  const handleCancel = () => {
    setShowForm(false);
    setEditingEvent(null);
    setFormData({
      title: '',
      content: '',
      date: '',
      image_url: '',
      posted_by: ''
    });
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const d = new Date(dateString);
    if (isNaN(d)) return dateString;
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
     <div className="events-page page-transition">
      {/* Hero Section */}
      <section className="events-hero">
        <div className="hero-content">
          <h1 className="events-title">Wine Events & Experiences</h1>
          <p>
            Join us for exclusive tastings, educational workshops, and unforgettable wine experiences.
          </p>
        </div>
      </section>

      <div className="events-container">
        {/* Admin Controls - ONLY show if user is admin */}
        {isAdmin && (
          <div className="admin-controls">
            <button className="btn-primary" onClick={() => setShowForm(true)}>
              + Create New Event
            </button>
          </div>
        )}

        {/* Confirmation Modal for Deleting Events */}
        {confirmOpen && confirmEvent && (
          <div className="confirm-overlay">
            <div className="confirm-modal">
              <h2>Confirm Delete</h2>
              <p>
                Are you sure you want to permanently delete "<strong>{confirmEvent.title}</strong>"{confirmEvent.date ? ` on ${formatDate(confirmEvent.date)}` : ''}?
              </p>
              <p className="muted">This action cannot be undone.</p>

              <div className="confirm-actions">
                <button className="btn-secondary" onClick={closeConfirm} disabled={isDeleting}>
                  Cancel
                </button>
                <button className="btn-delete" onClick={confirmDelete} disabled={isDeleting}>
                  {isDeleting ? 'Deleting...' : 'Delete Event'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Event Form */}
        {showForm && (
          <div className="event-form-overlay">
            <div className="event-form-container">
              <h2>{editingEvent ? 'Edit Event' : 'Create New Event'}</h2>
              <form onSubmit={handleSubmit} className="event-form">
                <div className="form-group">
                  <label>Event Title</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Content</label>
                  <textarea
                    name="content"
                    value={formData.content}
                    onChange={handleInputChange}
                    rows="4"
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Date</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Posted By (optional)</label>
                    <input
                      type="text"
                      name="posted_by"
                      value={formData.posted_by}
                      onChange={handleInputChange}
                      placeholder="Admin"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Image URL (Optional)</label>
                  <input
                    type="url"
                    name="image_url"
                    value={formData.image_url}
                    onChange={handleInputChange}
                    placeholder="https://example.com/image.jpg"
                  />
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn-primary">
                    {editingEvent ? 'Update Event' : 'Create Event'}
                  </button>
                  <button type="button" className="btn-secondary" onClick={handleCancel}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Events Grid */}
        <div className="events-grid">
          {events.length > 0 ? (
            events.map((event) => (
              <div key={event.id} className="event-card">
                <div className="event-image">
                  {event.image_url ? (
                    <img src={event.image_url} alt={event.title} />
                  ) : (
                    <div className="event-image-placeholder">
                      <span className="event-emoji">🍷</span>
                    </div>
                  )}
                </div>

                <div className="event-content">
                  <div className="event-header">
                    <h3>{event.title}</h3>
                    {/* Edit/Delete buttons - ONLY show if user is admin */}
                    {isAdmin && (
                      <div className="event-actions">
                        <button className="btn-edit" onClick={() => handleEdit(event)}>
                          Edit
                        </button>
                        <button className="btn-delete" onClick={() => handleDelete(event)}>
                          Delete
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="event-details">
                    <div className="event-detail">
                      <span className="detail-icon">📅</span>
                      <span>{formatDate(event.date)}</span>
                    </div>

                    {event.posted_by && (
                      <div className="event-detail">
                        <span className="detail-icon">👤</span>
                        <span>Posted by {event.posted_by}</span>
                      </div>
                    )}
                  </div>

                  <p className="event-description">{event.content}</p>

                  {event.created_at && (
                    <p className="event-meta">
                      <small>Created: {formatDate(event.created_at)}</small>
                    </p>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="no-events">
              <h3>No Events Scheduled</h3>
              <p>Check back later for upcoming wine events and experiences.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Events;