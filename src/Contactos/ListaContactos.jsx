import React from "react";

export default function ListaContactos({ contactos, onDelete }) {
  if (contactos.length === 0) {
    return <p className="mensaje">No hay contactos registrados.</p>;
  }

  return (
    <ul className="lista">
      {contactos.map((c) => (
        <li key={c.id} className="item">
          <strong>{c.nombre}</strong> | {c.correo} | {c.telefono}
          <button onClick={() => onDelete(c.id)} className="btn-eliminar">
            Eliminar
          </button>
        </li>
      ))}
    </ul>
  );
}