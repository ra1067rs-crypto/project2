import React, { useState } from "react";

const FIELDS = [
  { name: "name",    placeholder: "Full Name *",      type: "text",  required: true },
  { name: "company", placeholder: "Company / Title",  type: "text",  required: false },
  { name: "phone",   placeholder: "Phone Number",     type: "tel",   required: false },
  { name: "email",   placeholder: "Email Address *",  type: "email", required: true },
  { name: "avatar",  placeholder: "Avatar URL (optional)", type: "url", required: false },
];

const empty = { name: "", company: "", phone: "", email: "", bio: "", avatar: "" };

function ContactForm({ addContact }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [shake, setShake] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Invalid email";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    addContact({
      ...form,
      id: Date.now(),
      avatar: form.avatar ||
        `https://ui-avatars.com/api/?name=${encodeURIComponent(form.name)}&background=random&color=fff&size=128&bold=true`
    });

    setForm(empty);
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className={`contact-form ${shake ? "shake" : ""}`} noValidate>
      <h2 className="form-title">Add New Contact</h2>
      <div className="form-grid">
        {FIELDS.map(({ name, placeholder, type }) => (
          <div className="field-wrap" key={name}>
            <input
              name={name}
              type={type}
              value={form[name]}
              onChange={handleChange}
              placeholder={placeholder}
              className={`field ${errors[name] ? "field-error" : ""}`}
            />
            {errors[name] && <span className="error-msg">{errors[name]}</span>}
          </div>
        ))}
        <div className="field-wrap field-full">
          <textarea
            name="bio"
            value={form.bio}
            onChange={handleChange}
            placeholder="Short bio or description…"
            className="field field-textarea"
            rows={3}
          />
        </div>
      </div>
      <button type="submit" className="btn-submit">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="16">
          <path d="M12 5v14M5 12h14"/>
        </svg>
        Add to Rolodex
      </button>
    </form>
  );
}

export default ContactForm;