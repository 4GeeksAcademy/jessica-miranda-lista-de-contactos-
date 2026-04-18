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

  useEffect(() => { fetchContacts(dispatch); }, []);

  const handleConfirmDelete = async () => {
    await deleteContact(dispatch, contactToDelete.id);
    setContactToDelete(null);
  };

  return (
    <div className="contacts-page">
      <div className="contacts-toolbar">
        <button className="btn-add" onClick={() => navigate("/add")}>
          Add new contact
        </button>
      </div>

      {error && <div className="alert">{error}</div>}

      {loading && (
        <div className="loading-state">
          <div className="spinner" />
          <p>Cargando contactos...</p>
        </div>
      )}

      {!loading && contacts.length === 0 && (
        <div className="empty-state">
          <p>No hay contactos aún.</p>
          <button className="btn-add" onClick={() => navigate("/add")}>
            Add new contact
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