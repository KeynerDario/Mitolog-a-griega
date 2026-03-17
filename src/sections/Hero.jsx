import React from "react";
import "./Hero.css";

export default function Hero() {
  const scrollToGallery = () => {
    const galeria = document.getElementById("galeria");
    if (galeria) {
      galeria.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero">
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>Ecos de la Mitología Griega</h1>
          <p>Explora los dioses, héroes y leyendas que inspiraron la antigüedad.</p>
          <button onClick={scrollToGallery}>Ver Galería de Dioses</button>
        </div>
      </div>
    </section>
  );
}

