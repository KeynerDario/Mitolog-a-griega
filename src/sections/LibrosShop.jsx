import React, { useState } from "react";
import { books } from "../data/books";
import "./LibrosShop.css";

export default function LibrosShop({ darkMode }) {
  const [carrito, setCarrito] = useState([]);
  const [mostrarCarrito, setMostrarCarrito] = useState(false);

  const agregarAlCarrito = (libro) => {
    const productoExistente = carrito.find((item) => item.id === libro.id);

    if (productoExistente) {
      setCarrito(
        carrito.map((item) =>
          item.id === libro.id ? { ...item, cantidad: item.cantidad + 1 } : item
        )
      );
    } else {
      setCarrito([...carrito, { ...libro, cantidad: 1 }]);
    }
  };

  const eliminarDelCarrito = (id) => {
    setCarrito(carrito.filter((item) => item.id !== id));
  };

  const disminuirCantidad = (id) => {
    const producto = carrito.find((item) => item.id === id);
    if (producto.cantidad > 1) {
      setCarrito(
        carrito.map((item) =>
          item.id === id ? { ...item, cantidad: item.cantidad - 1 } : item
        )
      );
    } else {
      eliminarDelCarrito(id);
    }
  };

  const totalCarrito = carrito.reduce(
    (total, item) => total + item.price * item.cantidad,
    0
  );

  const cantidadProductos = carrito.reduce((total, item) => total + item.cantidad, 0);

  return (
    <section id="libros" className={`libros-shop ${darkMode ? "dark" : "light"}`}>
      <div className="libros-container">
        <h2>Tienda de Libros de Mitología Griega</h2>
        <p className="libros-subtitle">
          Descubre las historias más fascinantes de la antigüedad clásica
        </p>

        <div className="libros-grid">
          {books.map((libro) => (
            <div className="libro-card" key={libro.id}>
              <img src={libro.img} alt={libro.title} />
              <div className="libro-info">
                <h3>{libro.title}</h3>
                <p className="autor">por {libro.author}</p>
                <p className="descripcion">{libro.description}</p>
                <div className="libro-footer">
                  <span className="precio">${libro.price.toFixed(2)}</span>
                  <button
                    className="btn-agregar"
                    onClick={() => agregarAlCarrito(libro)}
                  >
                    Agregar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="carrito-section">
          <button
            className="btn-carrito-toggle"
            onClick={() => setMostrarCarrito(!mostrarCarrito)}
          >
            🛒 Carrito ({cantidadProductos})
          </button>

          {mostrarCarrito && (
            <div className="carrito-panel">
              <h3>Tu Carrito</h3>
              {carrito.length === 0 ? (
                <p className="carrito-vacio">El carrito está vacío</p>
              ) : (
                <>
                  <div className="carrito-items">
                    {carrito.map((item) => (
                      <div className="carrito-item" key={item.id}>
                        <div className="item-header">
                          <img src={item.img} alt={item.title} className="item-imagen" />
                          <div className="item-info">
                            <h4>{item.title}</h4>
                            <p className="item-price">${item.price.toFixed(2)}</p>
                          </div>
                        </div>
                        <div className="item-controls">
                          <button
                            className="btn-control"
                            onClick={() => disminuirCantidad(item.id)}
                          >
                            −
                          </button>
                          <span className="cantidad">{item.cantidad}</span>
                          <button
                            className="btn-control"
                            onClick={() => agregarAlCarrito(item)}
                          >
                            +
                          </button>
                          <button
                            className="btn-eliminar"
                            onClick={() => eliminarDelCarrito(item.id)}
                          >
                            ✕
                          </button>
                        </div>
                        <div className="item-subtotal">
                          ${(item.price * item.cantidad).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="carrito-total">
                    <h4>Total: ${totalCarrito.toFixed(2)}</h4>
                    <button className="btn-comprar">Proceder al Pago</button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
