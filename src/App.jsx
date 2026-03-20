import React, { useState } from "react";
import Header from "./components/Header";
import "./App.css";
import Hero from "./sections/Hero";
import LibrosShop from "./sections/LibrosShop";
import Gallery from "./sections/Gallery";
import History from "./sections/History";
import Fights from "./sections/Fights";
import Comentarios from "./sections/Comentarios";
import Footer from "./components/Footer";



function App() {
 const [darkMode, setDarkMode] = useState(false);

  const toggleMode = () => {
    setDarkMode(!darkMode); 
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Header darkMode={darkMode} toggleMode={toggleMode} />
      <Hero />
      <LibrosShop darkMode={darkMode} />
      <Gallery darkMode={darkMode} />
      <History darkMode={darkMode}/>
      <Fights darkMode={darkMode} />
      <Comentarios darkMode={darkMode} />
      <Footer darkMode={darkMode} />
    </div>
    
  );
}

export default App;