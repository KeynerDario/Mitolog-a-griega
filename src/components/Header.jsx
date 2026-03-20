import torch from "../assets/torch.png";
import redstone from "../assets/redstone.png";

function Header({ darkMode, toggleMode }) {

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="
      flex justify-between items-center
      px-10 py-4
      sticky top-0 z-[100]
      shadow-md
      transition-colors duration-300
      flex-wrap

      bg-[#222] text-[#f4e4bc]
      dark:bg-[#444] dark:text-[#f4e4bc]

      bg-opacity-100 !bg-opacity-100
      backdrop-blur-0
    ">

      <h1 
        onClick={scrollToTop} 
        className="cursor-pointer text-xl hover:text-yellow-400 dark:hover:text-yellow-300"
      >
        G⚡︎⚡︎G
      </h1>

      <nav className="flex gap-6 flex-wrap justify-center">
        <a className="font-bold hover:text-yellow-400 dark:hover:text-yellow-300" href="#galeria">Galería</a>
        <a className="font-bold hover:text-yellow-400 dark:hover:text-yellow-300" href="#historia">Historia</a>
        <a className="font-bold hover:text-yellow-400 dark:hover:text-yellow-300" href="#peleas">Peleas</a>
        <a className="font-bold hover:text-yellow-400 dark:hover:text-yellow-300" href="#comentarios">Comentarios</a>
        <a className="font-bold hover:text-yellow-400 dark:hover:text-yellow-300" href="#libros">Libros</a>
      </nav>

      <div 
        className="cursor-pointer flex items-center"
        onClick={toggleMode}
      >
        <img
          src={darkMode ? torch : redstone}
          alt="modo"
          className={`
            object-cover
            transition-transform duration-300
            active:scale-95

            ${darkMode 
              ? "w-[45px] h-[45px] scale-150"  
              : "w-[45px] h-[45px] hover:scale-110"}
          `}
          style={{ imageRendering: "pixelated" }}
        />
      </div>

    </header>
  );
}

export default Header;