// src/pages/SalesPage.jsx (CORREGIDO)

import React, { useState, useEffect } from "react";
import { getSales } from "../services/api";
import { Link } from "react-router-dom";
import { FaHistory, FaShoppingCart, FaStore } from "react-icons/fa"; // Asegúrate de tener react-icons instalado

function SalesPage() {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSales = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getSales();

        // --- CORRECCIÓN #1: El SORT ---
        // Comparamos las fechas como strings (o convirtiéndolas a objetos Date)
        const sortedSales = data.sort(
          (a, b) => new Date(b.purchaseDate) - new Date(a.purchaseDate)
        );
        setSales(sortedSales);
      } catch (err) {
        setError(
          "No se pudo cargar el historial de compras. Asegúrate de que el backend esté funcionando."
        );
        console.error(err);
      }
      setLoading(false);
    };
    fetchSales();
  }, []);

  if (loading) {
    return (
      <div className="page sales-page loading-state">
        <FaHistory className="loading-icon" />
        <p>Cargando historial de compras...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page sales-page error-state">
        <p className="error-message">{error}</p>
        <Link to="/" className="btn btn-primary">
          Volver al inicio
        </Link>
      </div>
    );
  }

  return (
    <div className="page sales-page">
      <h1>
        <FaShoppingCart /> Mis Compras
      </h1>

      <div className="sales-list">
        {sales.length === 0 ? (
          <div className="empty-state">
            <FaHistory className="empty-icon" />
            <p>Aún no has registrado ninguna compra.</p>
            <Link to="/" className="btn btn-primary">
              <FaStore /> Explorar Productos
            </Link>
          </div>
        ) : (
          sales.map((sale) => (
            <div key={sale.id} className="sale-item">
              <p>
                <strong>ID de Compra:</strong> {sale.id}
              </p>
              <p>
                <strong>ID de Producto:</strong>
                <Link
                  to={`/item/${sale.productId}`}
                  className="product-id-link"
                >
                  {sale.productId}
                </Link>
              </p>

              {/* --- CORRECCIÓN #2: El FORMATO --- */}
              {/* Simplemente pasamos el string de la API a new Date() */}
              <p>
                <strong>Fecha:</strong>{" "}
                {new Date(sale.purchaseDate).toLocaleString()}
              </p>
            </div>
          ))
        )}
      </div>

      <Link to="/" className="btn btn-secondary btn-home">
        Volver al inicio
      </Link>
    </div>
  );
}

export default SalesPage;
