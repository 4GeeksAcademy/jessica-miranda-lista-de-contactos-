const AGENDA_SLUG = "jessica-agenda"; // ← cambia esto por tu nombre único
const BASE_URL = `https://playground.4geeks.com/contact/agendas/${AGENDA_SLUG}/contacts`;

export const initialStore = () => ({
  contacts: [],
  loading: false,
  error: null,
});

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case "set_contacts":
      return { ...store, contacts: action.payload };
    case "set_loading":
      return { ...store, loading: action.payload };
    case "set_error":
      return { ...store, error: action.payload };
    default:
      throw Error("Unknown action: " + action.type);
  }
}

// ── Funciones CRUD (las llamas desde tus componentes) ──

export async function fetchContacts(dispatch) {
  dispatch({ type: "set_loading", payload: true });
  try {
    // Crea la agenda si no existe
    await fetch(`https://playground.4geeks.com/contact/agendas/${AGENDA_SLUG}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });
    const res = await fetch(BASE_URL);
    if (!res.ok) throw new Error("Error al cargar contactos");
    const data = await res.json();
    dispatch({ type: "set_contacts", payload: data.contacts || [] });
  } catch (err) {
    dispatch({ type: "set_error", payload: err.message });
  } finally {
    dispatch({ type: "set_loading", payload: false });
  }
}

export async function createContact(dispatch, contactData) {
  dispatch({ type: "set_loading", payload: true });
  try {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contactData),
    });
    if (!res.ok) throw new Error("Error al crear contacto");
    await fetchContacts(dispatch);
    return true;
  } catch (err) {
    dispatch({ type: "set_error", payload: err.message });
    return false;
  } finally {
    dispatch({ type: "set_loading", payload: false });
  }
}

export async function updateContact(dispatch, id, contactData) {
  dispatch({ type: "set_loading", payload: true });
  try {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contactData),
    });
    if (!res.ok) throw new Error("Error al actualizar contacto");
    await fetchContacts(dispatch);
    return true;
  } catch (err) {
    dispatch({ type: "set_error", payload: err.message });
    return false;
  } finally {
    dispatch({ type: "set_loading", payload: false });
  }
}

export async function deleteContact(dispatch, id) {
  dispatch({ type: "set_loading", payload: true });
  try {
    const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Error al eliminar contacto");
    await fetchContacts(dispatch);
    return true;
  } catch (err) {
    dispatch({ type: "set_error", payload: err.message });
    return false;
  } finally {
    dispatch({ type: "set_loading", payload: false });
  }
  
}