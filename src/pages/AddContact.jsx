import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { createContact, updateContact } from "../store";

const emptyForm = { name: "", phone: "", email: "", address: "", profile_picture: "" };

export default function AddContact() {
  const { store, dispatch } = useGlobalReducer();
  const { contacts, loading } = store;
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);

  const [formData, setFormData] = useState(emptyForm);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (isEditing) {
      const contact = contacts.find((c) => String(c.id) === String(id));
      if (contact) setFormData({
        name: contact.name || "",
        phone: contact.phone || "",
        email: contact.email || "",
        address: contact.address || "",
        profile_picture: contact.profile_picture || "",
      });
    }
  }, [id, contacts, isEditing]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setFormError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) { setFormError("El nombre es obligatorio."); return; }
    const success = isEditing
      ? await updateContact(dispatch, id, formData)
      : await createContact(dispatch, formData);
    if (success) navigate("/");
  };

  return (
    <div className="form-page">
      <h1 className="form-title">
        {isEditing ? "Add a new contact" : "Add a new contact"}
      </h1>

      {formError && <div className="alert">{formError}</div>}

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input id="name" name="name" type="text" placeholder="Full Name"
            value={formData.name} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="Email"
            value={formData.email} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" type="tel" placeholder="Phone"
            value={formData.phone} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="address">Address</label>
          <input id="address" name="address" type="text" placeholder="Address"
            value={formData.address} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="profile_picture">Photo URL (opcional)</label>
          <input id="profile_picture" name="profile_picture" type="url" placeholder="https://..."
            value={formData.profile_picture} onChange={handleChange} />
        </div>

        <button type="submit" className="btn-save" disabled={loading}>
          {loading ? "Saving..." : "save"}
        </button>
        <button type="button" className="link-back" onClick={() => navigate("/")}>
          or get back to contacts
        </button>
      </form>
    </div>
  );
}
