import "./Gallery.css"
import { gallery } from "../data/gallery";


  function Gallery({ darkMode }) {
  return (
    <section id="galeria" className={`gallery ${darkMode ? "dark" : "light"}`}>
      <h2>Dioses Principales de la Mitología Griega</h2>

      <div className="gallery-container">
        {gallery.map((god, index) => (
          <div className="card" key={index}>
            <img src={god.img} 
            alt={god.name} />
            <h3>{god.name}</h3>
            <p>{god.bio}</p>
          </div>
        ))}
      </div>
    </section>
  );
}



export default Gallery;