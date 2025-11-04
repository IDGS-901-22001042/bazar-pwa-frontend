// src/pages/DetailPage.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom"; // Importa Link
import { getItemById, addSale } from "../services/api";
import {
  FaShoppingCart,
  FaShareAlt,
  FaStar,
  FaBox,
  FaTag,
} from "react-icons/fa"; // Nuevos iconos

function DetailPage() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getItemById(id);
        setProduct(data);
      } catch (err) {
        setError(
          "No se pudo encontrar el producto. Puede que haya sido eliminado o la conexión falló."
        );
        console.error(err);
      }
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  const handleBuy = async () => {
    try {
      const success = await addSale(product.id);
      if (success) {
        alert("¡Compra registrada con éxito! Revisa tus compras.");
        navigate("/sales");
      } else {
        alert("Error al registrar la compra. Intenta de nuevo.");
      }
    } catch (err) {
      alert(
        "Hubo un problema al conectar con el servidor para registrar la compra."
      );
      console.error(err);
    }
  };

  const handleShare = () => {
    const shareUrl = window.location.href;
    const shareText = `¡Mira este producto en Bazar Online: ${
      product.title
    } por $${product.price.toFixed(2)}!`;

    if (navigator.share) {
      navigator
        .share({
          title: product.title,
          text: shareText,
          url: shareUrl,
        })
        .catch((err) => console.log("Error al compartir:", err));
    } else {
      navigator.clipboard.writeText(shareUrl);
      alert("¡Enlace del producto copiado al portapapeles!");
    }
  };

  if (loading) {
    return (
      <div className="page detail-page loading-state">
        <FaBox className="loading-icon" />
        <p>Cargando detalles del producto...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="page detail-page error-state">
        <p className="error-message">{error}</p>
        <Link to="/" className="btn btn-primary">
          Volver al inicio
        </Link>
      </div>
    );
  }

  return (
    <div className="page detail-page">
      <div className="product-image-container">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="detail-img"
        />
      </div>

      <div className="product-details-content">
        <h1>{product.title}</h1>
        <p className="detail-brand">
          Marca: <FaTag /> {product.brand}
        </p>
        <p className="detail-rating">
          Rating: {product.rating.toFixed(2)} <FaStar />
        </p>
        <p className="detail-price">${product.price.toFixed(2)}</p>

        <p className="detail-description">{product.description}</p>

        <p className="detail-stock">Stock disponible: {product.stock}</p>

        <div className="detail-buttons">
          <button onClick={handleBuy} className="btn-buy">
            <FaShoppingCart /> Comprar
          </button>
          <button onClick={handleShare} className="btn-share">
            <FaShareAlt /> Compartir
          </button>
        </div>
        <Link to="/" className="btn btn-secondary mt-4">
          Volver al Inicio
        </Link>
      </div>
    </div>
  );
}

export default DetailPage;
