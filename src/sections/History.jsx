import React from "react";
import "./History.css";

function History({ darkMode }) {
  return (
    <section id="historia" className={`historia ${darkMode ? "dark" : "light"}`}>

      <h2 className="historia-title">Historia de los Dioses Griegos</h2>

      <div className="book">

        <div className="page left">
          <p>
            En la antigua Grecia, la mitología era una parte fundamental de la
            vida cotidiana. Los dioses del Olimpo representaban fuerzas de la
            naturaleza y emociones humanas, explicando fenómenos que las
            personas aún no podían comprender.
          </p>

          <p>
            Zeus era considerado el rey de los dioses y gobernaba desde el
            Monte Olimpo. Con su rayo controlaba el cielo y mantenía el orden
            entre los dioses y los mortales.
          </p>

          <p>
            Poseidón dominaba los mares y provocaba tormentas cuando se
            enfurecía. Los marineros le ofrecían sacrificios para asegurar
            viajes seguros a través del Mediterráneo.
          </p>

          <p>
            Hades gobernaba el inframundo, el reino donde las almas iban
            después de la muerte, manteniendo el equilibrio entre la vida y
            el mundo de los muertos.
          </p>
        </div>

        <div className="page right">

          <p>
            Atenea representaba la sabiduría, la estrategia y la justicia.
            Muchas ciudades buscaban su protección y guía en tiempos de guerra
            y paz.
          </p>

          <p>
            Ares simbolizaba la brutalidad de la guerra, mientras que Apolo
            representaba la música, el arte y la luz del sol.
          </p>

          <p>
            Las historias de estos dioses fueron transmitidas durante siglos
            mediante poemas épicos, esculturas y relatos que explicaban el
            origen del mundo y las hazañas de héroes legendarios.
          </p>

          <p>
            Hoy en día, la mitología griega continúa inspirando libros,
            películas, videojuegos y estudios sobre una de las culturas más
            influyentes de la historia.
          </p>

        </div>

      </div>
    </section>
  );
}

export default History;