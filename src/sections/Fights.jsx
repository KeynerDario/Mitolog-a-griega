import React from "react";
import "./Fights.css";
import { fights } from "../data/fights";

function Fights({ darkMode }) {
  return (
    <section id="peleas" className={`peleas ${darkMode ? "dark" : "light"}`}>
      <h2 className="peleas-title">Grandes Peleas de los Dioses</h2>

      <div className="fight-container">
        {fights.map((fight, index) => (
          <div className="fight-card" key={index}>
            <img src={fight.img} alt={fight.gods} />
            <h3>{fight.gods}</h3>
            <p>{fight.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Fights;