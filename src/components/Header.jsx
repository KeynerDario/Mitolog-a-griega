import React from "react";
import "./Header.css";
import torch from "../assets/torch.png";
import redstone from "../assets/redstone.png";

function Header({ darkMode, toggleMode }) {

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="header">

      <h1 onClick={scrollToTop} className="clickable-title">
        G⚡︎⚡︎G
      </h1>

      <nav className="nav">
        <a href="#galeria">Galería</a>
        <a href="#historia">Historia</a>
        <a href="#peleas">Peleas</a>
        <a href="#comentarios">Comentarios</a>
      </nav>

      <div className="mode-toggle" onClick={toggleMode}>
          <img
            src={darkMode ? torch : redstone}
            alt="modo"
            className={`mode-img ${darkMode ? "torch-img" : ""}`}
          />
      </div>

    </header>
  );
}

export default Header;