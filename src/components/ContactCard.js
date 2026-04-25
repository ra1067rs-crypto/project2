import React, { useState } from "react";

function ContactCard({ contact, onDelete }) {
  const [flipped, setFlipped] = useState(false);
  const [imgErr, setImgErr] = useState(false);

  const fallback = `https://ui-avatars.com/api/?name=${encodeURIComponent(contact.name)}&background=random&color=fff&size=128&bold=true`;

  return (
    <div className="card-scene" onClick={() => setFlipped(!flipped)}>
      <div className={`card-body ${flipped ? "flipped" : ""}`}>

        {/* FRONT */}
        <div className="card-face card-front">
          <div className="card-accent" />
          <img
            src={imgErr ? fallback : contact.avatar}
            alt={contact.name}
            className="card-avatar"
            onError={() => setImgErr(true)}
          />
          <div className="card-info">
            <h3 className="card-name">{contact.name}</h3>
            {contact.company && <p className="card-company">{contact.company}</p>}
            {contact.bio && <p className="card-bio">{contact.bio}</p>}
          </div>
          <div className="card-flip-hint">click to flip</div>
        </div>

        {/* BACK */}
        <div className="card-face card-back">
          <div className="card-back-header">
            <h3 className="card-name">{contact.name}</h3>
            {contact.company && <p className="card-company">{contact.company}</p>}
          </div>
          <div className="card-contacts">
            {contact.email && (
              <a href={`mailto:${contact.email}`} className="card-link" onClick={e => e.stopPropagation()}>
                <span className="card-link-icon">✉</span>
                {contact.email}
              </a>
            )}
            {contact.phone && (
              <a href={`tel:${contact.phone}`} className="card-link" onClick={e => e.stopPropagation()}>
                <span className="card-link-icon">✆</span>
                {contact.phone}
              </a>
            )}
          </div>
          <button
            className="card-delete"
            onClick={(e) => { e.stopPropagation(); onDelete(contact.id); }}
          >
            Remove Contact
          </button>
        </div>

      </div>
    </div>
  );
}

export default ContactCard;