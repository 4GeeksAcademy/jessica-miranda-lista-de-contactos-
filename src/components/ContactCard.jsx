import { useNavigate } from "react-router-dom";

export default function ContactCard({ contact, onDeleteRequest }) {
  const navigate = useNavigate();

  const getInitials = (name) => {
    if (!name) return "?";
    return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
  };

  return (
    <div className="contact-card">
      <div className="contact-avatar">
        {contact.profile_picture
          ? <img src={contact.profile_picture} alt={contact.name} />
          : <span className="avatar-initials">{getInitials(contact.name)}</span>
        }
      </div>
      <div className="contact-info">
        <h3 className="contact-name">{contact.name}</h3>
        <div className="contact-details">
          {contact.phone && <p className="contact-detail"><span className="detail-icon">📞</span> {contact.phone}</p>}
          {contact.email && <p className="contact-detail"><span className="detail-icon">✉️</span> {contact.email}</p>}
          {contact.address && <p className="contact-detail"><span className="detail-icon">📍</span> {contact.address}</p>}
        </div>
      </div>
      <div className="contact-actions">
        <button className="btn-icon btn-edit" onClick={() => navigate(`/edit/${contact.id}`)} title="Editar">✏️</button>
        <button className="btn-icon btn-delete" onClick={() => onDeleteRequest(contact)} title="Eliminar">🗑️</button>
      </div>
    </div>
  );
}