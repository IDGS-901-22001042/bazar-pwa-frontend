// src/components/ProductCard.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa"; // Icono de estrella

// Este componente solo recibe un 'product' y lo muestra
function ProductCard({ product }) {
  // Asegurarse de que el precio sea un número y tenga 2 decimales
  const formattedPrice = product.price
    ? `$${product.price.toFixed(2)}`
    : "Precio no disponible";
  const formattedRating = product.rating ? product.rating.toFixed(2) : "N/A";

  return (
    <Link to={`/item/${product.id}`} className="product-card">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="product-card-img"
      />
      <div className="product-card-info">
        <h3 className="product-card-title">{product.title}</h3>
        <p className="product-card-category">{product.category}</p>
        <p className="product-card-price">{formattedPrice}</p>
        <p className="product-card-rating">
          {formattedRating} <FaStar /> {/* Icono de estrella */}
        </p>
      </div>
    </Link>
  );
}

export default ProductCard;
