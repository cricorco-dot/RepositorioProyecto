import React, { useState } from "react";
import "./Contactos.css"

export default function FormularioContactos({ onAdd }) {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nombre || !correo || !telefono) {
      alert("Todos los campos son obligatorios");
      return;
    }

    onAdd({ nombre, correo, telefono });

    setNombre("");
    setCorreo("");
    setTelefono("");
  };

  return (
    <form onSubmit={handleSubmit} className="formulario">
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <input
        type="email"
        placeholder="Correo"
        value={correo}
        onChange={(e) => setCorreo(e.target.value)}
      />
      <input
        type="tel"
        placeholder="Teléfono"
        value={telefono}
        onChange={(e) => setTelefono(e.target.value)}
      />
      <button type="submit">Agregar</button>
    </form>
  );
}