import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { createContact, updateContact } from "../store";

const emptyForm = { name: "", phone: "", email: "", address: "", profile_picture: "" };

export default function AddContact() {
  const { store, dispatch } = useGlobalReducer();
  const { contacts, loading, error } = store;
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
    if (success) navigate("/contacts");
  };

  return (
    <div className="page form-page">
      <div className="form-container">
        <div className="form-header">
          <button className="btn-back" onClick={() => navigate("/contacts")}>← Volver</button>
          <h1 className="page-title">{isEditing ? "✏️ Editar Contacto" : "➕ Nuevo Contacto"}</h1>
        </div>

        {(error || formError) && <div className="alert alert-error">{formError || error}</div>}

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="name">Nombre completo *</label>
            <input id="name" name="name" type="text" placeholder="Ej. María García"
              value={formData.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Teléfono</label>
            <input id="phone" name="phone" type="tel" placeholder="Ej. +52 55 1234 5678"
              value={formData.phone} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="email">Correo electrónico</label>
            <input id="email" name="email" type="email" placeholder="Ej. maria@email.com"
              value={formData.email} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="address">Dirección</label>
            <input id="address" name="address" type="text" placeholder="Ej. Calle Reforma 100, CDMX"
              value={formData.address} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="profile_picture">URL de foto (opcional)</label>
            <input id="profile_picture" name="profile_picture" type="url"
              placeholder="https://ejemplo.com/foto.jpg"
              value={formData.profile_picture} onChange={handleChange} />
            {formData.profile_picture && (
              <div className="photo-preview">
                <img src={formData.profile_picture} alt="Vista previa"
                  onError={(e) => (e.target.style.display = "none")} />
              </div>
            )}
          </div>
          <div className="form-actions">
            <button type="button" className="btn-secondary"
              onClick={() => navigate("/contacts")} disabled={loading}>Cancelar</button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Guardando..." : isEditing ? "Guardar cambios" : "Agregar contacto"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}