import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { fetchContacts, deleteContact } from "../store";
import ContactCard from "../components/ContactCard";
import DeleteModal from "../components/DeleteModal";

export default function Contacts() {
  const { store, dispatch } = useGlobalReducer();
  const { contacts, loading, error } = store;
  const [contactToDelete, setContactToDelete] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchContacts(dispatch);
  }, []);

  const handleConfirmDelete = async () => {
    await deleteContact(dispatch, contactToDelete.id);
    setContactToDelete(null);
  };

  return (
    <div className="page contacts-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">📒 Mis Contactos</h1>
          <p className="page-subtitle">{contacts.length} contacto{contacts.length !== 1 ? "s" : ""}</p>
        </div>
        <button className="btn-primary" onClick={() => navigate("/add")}>
          + Nuevo Contacto
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading && (
        <div className="loading-state">
          <div className="spinner" />
          <p>Cargando contactos...</p>
        </div>
      )}

      {!loading && contacts.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">👥</div>
          <h2>No hay contactos aún</h2>
          <p>¡Agrega tu primer contacto para comenzar!</p>
          <button className="btn-primary" onClick={() => navigate("/add")}>
            + Agregar Contacto
          </button>
        </div>
      )}

      {!loading && contacts.length > 0 && (
        <div className="contacts-list">
          {contacts.map((contact) => (
            <ContactCard
              key={contact.id}
              contact={contact}
              onDeleteRequest={setContactToDelete}
            />
          ))}
        </div>
      )}

      <DeleteModal
        contact={contactToDelete}
        onConfirm={handleConfirmDelete}
        onCancel={() => setContactToDelete(null)}
      />
    </div>
  );
}