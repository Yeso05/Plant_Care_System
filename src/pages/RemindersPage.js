import React from 'react';
import Reminders from '../components/Reminders';

function RemindersPage({ reminders, addReminder, deleteReminder }) {
  return (
    <div className="page-container">
      <Reminders reminders={reminders} addReminder={addReminder} deleteReminder={deleteReminder} />
    </div>
  );
}

export default RemindersPage;
