// PerfilUsuario.jsx
import React, { useState, useEffect } from "react";
import FormularioContactos from "./Contactos/FormularioContactos";
import ListaContactos from "./Contactos/ListaContactos";
import './App.css';
import Pasatiempos from './Pasatiempos/Pasatiempos';
import Vehiculos from './Vehiculos/Vehiculos';
import Comidas from './Comidas/Comidas';
import Colores from './Colores/Colores';
import Tarjeta from './Tarjeta/Tarjeta';
import Contactos from './Contactos/Contactos';

function PerfilUsuario() {

  const [contactos, setContactos] = useState([]);
  const [filtro, setFiltro] = useState("");

  // cargar desde localStorage
  useEffect(() => {
    const dataGuardada = localStorage.getItem("contactos");
    if (dataGuardada) {
      setContactos(JSON.parse(dataGuardada));
    }
  }, []);

  // guardar en localStorage
  useEffect(() => {
    localStorage.setItem("contactos", JSON.stringify(contactos));
  }, [contactos]);

  // agregar con id único
  const agregarContacto = (nuevo) => {
    const nuevoConId = { ...nuevo, id: Date.now() }; // id único
    setContactos([...contactos, nuevoConId]);
  };

  // eliminar por id
  const eliminarContacto = (id) => {
    setContactos(contactos.filter((c) => c.id !== id));
  };

  // filtro por nombre
  const contactosFiltrados = contactos.filter((c) =>
    c.nombre.toLowerCase().includes(filtro.toLowerCase())
  ); 

  return (
    <div className="perfil-contenedor">
      <div className="perfil-tarjeta">
        <Tarjeta/>       
        <div className="perfil-info">
          <Pasatiempos/>          
          <Vehiculos/>
          <Comidas/>
          <Colores/>
          <Contactos/>
          <FormularioContactos onAdd={agregarContacto} />
          <div className='perfil-seccion'><h3> </h3></div>
          <input
            type="text"
            placeholder="Buscar por nombre..."
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            className="input-buscar"
          />
          <div className='perfil-seccion'><h3> </h3></div>
          <ListaContactos contactos={contactosFiltrados} onDelete={eliminarContacto} />                                                         
        </div>
      </div>
    </div>
  );
}

export default PerfilUsuario;
