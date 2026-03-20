import React, { useState } from "react";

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
      className={`
        py-20 px-5 text-center transition-all duration-300
        ${darkMode 
          ? "bg-[#1c1c1c] text-[#f4e4bc]" 
          : "bg-[#f4e4bc] text-[#2c2c2c]"}
      `}
    >

      <h2 className="text-2xl font-bold">
        Comentarios de los Visitantes
      </h2>

      <form 
        onSubmit={enviarComentario} 
        className="flex flex-col max-w-[500px] mx-auto my-8 gap-4"
      >

        <input
          type="text"
          placeholder="Tu nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="p-2 rounded-md text-black bg-white"
        />

        <textarea
          placeholder="Escribe tu comentario sobre la página..."
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          className="p-2 rounded-md text-black min-h-[100px] resize-none bg-white"
        />

        <label className="font-bold">
          Calificación (1 - 10)
        </label>

        <input
          type="number"
          min="1"
          max="10"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="p-2 rounded-md text-black bg-white"
        />

        <button
          type="submit"
          className="p-2 rounded-md bg-[#c9a227] text-white cursor-pointer hover:opacity-90"
        >
          Publicar
        </button>

      </form>

      <div className="max-w-[800px] mx-auto my-10 flex flex-col gap-5">

        {comentarios.length === 0 && (
          <p className="opacity-70">
            Aún no hay comentarios. ¡Sé el primero!
          </p>
        )}

        {comentarios.map((c, index) => (
          <div 
            key={index} 
            className="p-5 rounded-xl bg-white/10"
          >

            <h4 className="font-bold">{c.nombre}</h4>

            <p className="font-bold my-2 text-[#c9a227]">
              ⭐ Calificación: {c.rating}/10
            </p>

            <p>{c.mensaje}</p>

            <button
              onClick={() => eliminarComentario(index)}
              className="mt-2 px-3 py-1 rounded bg-[#b22222] text-white hover:bg-[#8b0000]"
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