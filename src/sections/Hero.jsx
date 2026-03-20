import React from "react";

export default function Hero() {
  const scrollToGallery = () => {
    const galeria = document.getElementById("galeria");
    if (galeria) {
      galeria.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className="h-[80vh] bg-cover bg-center flex items-center justify-center text-[#f4e4bc] text-center relative"
      style={{
        backgroundImage:
          "url('https://plus.unsplash.com/premium_photo-1661911756283-fd0fbefee201?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0')",
      }}
    >
      <div className="w-full h-full bg-black/50 flex items-center justify-center">
        <div className="max-w-[700px] p-8 dark:bg-[rgba(50,50,50,0.6)]">
          <h1 className="text-5xl mb-4">Ecos de la Mitología Griega</h1>
          <p className="text-lg mb-8">
            Explora los dioses, héroes y leyendas que inspiraron la antigüedad.
          </p>
          <button
            onClick={scrollToGallery}
            className="px-6 py-3 text-lg rounded cursor-pointer bg-[#949490] text-[#222] font-bold transition-colors duration-300 hover:bg-[#e6c200] dark:bg-[#444] dark:text-[#f4e4bc] dark:hover:bg-[#666]"
          >
            Ver Galería de Dioses
          </button>
        </div>
      </div>
    </section>
  );
}