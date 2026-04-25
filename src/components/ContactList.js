import React from "react";
import ContactCard from "./ContactCard";

function ContactList({ contacts, onDelete }) {
  if (contacts.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">◎</div>
        <p className="empty-title">No contacts found</p>
        <p className="empty-sub">Try a different search, or add a new contact above.</p>
      </div>
    );
  }

  return (
    <div className="card-grid">
      {contacts.map((c, i) => (
        <div
          key={c.id}
          className="card-appear"
          style={{ animationDelay: `${i * 60}ms` }}
        >
          <ContactCard contact={c} onDelete={onDelete} />
        </div>
      ))}
    </div>
  );
}

export default ContactList;