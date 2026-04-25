import React, { useState } from "react";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";

function App() {
  const [contacts, setContacts] = useState([
    {
      id: 1,
      name: "Aria Nakamura",
      company: "Luminary Labs",
      phone: "+1 (555) 201-4892",
      email: "aria@luminarylabs.io",
      bio: "Product designer obsessed with turning complexity into clarity.",
      avatar: "https://ui-avatars.com/api/?name=Aria+Nakamura&background=e8d5c4&color=5a3e2b&size=128&bold=true"
    },
    {
      id: 2,
      name: "Marcus Webb",
      company: "Forge Studios",
      phone: "+1 (555) 874-3310",
      email: "marcus@forgestudios.co",
      bio: "Full-stack engineer building tools that developers actually love.",
      avatar: "https://ui-avatars.com/api/?name=Marcus+Webb&background=c4d4e8&color=1e3a5f&size=128&bold=true"
    },
    {
      id: 3,
      name: "Senna Okafor",
      company: "Verdant Capital",
      phone: "+1 (555) 993-6741",
      email: "senna@verdantcap.com",
      bio: "Venture strategist backing founders who think in decades.",
      avatar: "https://ui-avatars.com/api/?name=Senna+Okafor&background=c4e8d0&color=1a4a2e&size=128&bold=true"
    }
  ]);
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);

  const addContact = (contact) => {
    setContacts([contact, ...contacts]);
    setFormOpen(false);
  };

  const deleteContact = (id) => {
    setContacts(contacts.filter(c => c.id !== id));
  };

  const filteredContacts = contacts.filter(c =>
    c.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.company?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <div className="noise" />

      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-dot" />
            <h1>Rolodex</h1>
            <span className="brand-tag">Contact Manager</span>
          </div>
          <div className="header-right">
            <div className="search-wrap">
              <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder="Search name or company…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-input"
              />
              {search && (
                <button className="search-clear" onClick={() => setSearch("")}>×</button>
              )}
            </div>
            <button className="btn-add" onClick={() => setFormOpen(!formOpen)}>
              <span>{formOpen ? "✕ Cancel" : "+ New Contact"}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="main">
        <div className={`form-drawer ${formOpen ? "open" : ""}`}>
          <ContactForm addContact={addContact} />
        </div>

        <div className="stats-bar">
          <span className="stats-count">
            {filteredContacts.length} {filteredContacts.length === 1 ? "contact" : "contacts"}
            {search && ` matching "${search}"`}
          </span>
        </div>

        <ContactList contacts={filteredContacts} onDelete={deleteContact} />
      </main>
    </div>
  );
}

export default App;