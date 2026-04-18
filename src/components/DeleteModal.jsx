export default function DeleteModal({ contact, onConfirm, onCancel }) {
  if (!contact) return null;
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-icon">⚠️</div>
        <h2 className="modal-title">¿Eliminar contacto?</h2>
        <p className="modal-text">
          Estás a punto de eliminar a <strong>{contact.name}</strong>. Esta acción no se puede deshacer.
        </p>
        <div className="modal-actions">
          <button className="btn-cancel" onClick={onCancel}>Cancelar</button>
          <button className="btn-confirm-delete" onClick={onConfirm}>Sí, eliminar</button>
        </div>
      </div>
    </div>
  );
}