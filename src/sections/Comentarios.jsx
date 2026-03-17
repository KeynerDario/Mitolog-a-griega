import React, { useState } from "react";
import "./Comentarios.css";

function Comentarios({ darkMode }) {

  const [comentarios, setComentarios] = useState([]);
  const [nombre, setNombre] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [rating, setRating] = useState(5);

  const enviarComentario = (e) => {
    e.preventDefault();

    if (!nombre || !mensaje) return;

    const nuevoComentario = {
      nombre,
      mensaje,
      rating
    };

    setComentarios([nuevoComentario, ...comentarios]);

    setNombre("");
    setMensaje("");
    setRating(5);
  };

  const eliminarComentario = (index) => {
    const nuevosComentarios = comentarios.filter((_, i) => i !== index);
    setComentarios(nuevosComentarios);
  };

  return (
    <section
      id="comentarios"
      className={`comentarios ${darkMode ? "dark" : "light"}`}
    >

      <h2>Comentarios de los Visitantes</h2>

      <form onSubmit={enviarComentario} className="comentario-form">

        <input
          type="text"
          placeholder="Tu nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <textarea
          placeholder="Escribe tu comentario sobre la página..."
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
        />

        <label>Calificación (1 - 10)</label>
        <input
          type="number"
          min="1"
          max="10"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        />

        <button type="submit">Publicar</button>

      </form>

      <div className="lista-comentarios">

        {comentarios.length === 0 && (
          <p className="sin-comentarios">
            Aún no hay comentarios. ¡Sé el primero!
          </p>
        )}

        {comentarios.map((c, index) => (
          <div key={index} className="comentario-card">

            <h4>{c.nombre}</h4>

            <p className="rating">
              ⭐ Calificación: {c.rating}/10
            </p>

            <p>{c.mensaje}</p>

            <button
              className="delete-btn"
              onClick={() => eliminarComentario(index)}
            >
              Eliminar
            </button>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Comentarios;