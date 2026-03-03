import React, { useState } from 'react';

function Reminders({ reminders, addReminder, deleteReminder }) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', date: '', time: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    addReminder(formData);
    setFormData({ title: '', date: '', time: '' });
    setShowForm(false);
  };

  return (
    <div className="card">
      <h2>⏰ Reminders</h2>
      
      {!showForm && (
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          + Add Reminder
        </button>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Water Plant"
              required
            />
          </div>
          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Time</label>
            <input
              type="time"
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">Save</button>
          <button type="button" className="btn" onClick={() => setShowForm(false)} style={{ marginLeft: '10px' }}>
            Cancel
          </button>
        </form>
      )}

      <div className="reminder-list">
        {reminders.map((reminder) => (
          <div key={reminder.id} className="reminder-item">
            <div className="reminder-info">
              <h4>{reminder.title}</h4>
              <p>{reminder.date} at {reminder.time}</p>
            </div>
            <button className="btn btn-danger" onClick={() => deleteReminder(reminder.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reminders;
