// src/pages/ResultsPage.jsx
import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom"; // Importa Link
import { searchItems } from "../services/api";
import ProductCard from "../components/ProductCard";
import { FaBoxOpen, FaSearch } from "react-icons/fa"; // Nuevos iconos

function ResultsPage() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchParams] = useSearchParams();
  const query = searchParams.get("search");

  useEffect(() => {
    if (!query) {
      setLoading(false);
      return;
    }

    const fetchResults = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await searchItems(query);
        setResults(data);
      } catch (err) {
        setError("Ocurrió un error al buscar los productos. Intenta de nuevo.");
        console.error(err);
      }
      setLoading(false);
    };

    fetchResults();
  }, [query]);

  if (loading) {
    return (
      <div className="page results-page loading-state">
        <FaSearch className="loading-icon" />
        <p>Buscando "{query}"...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page results-page error-state">
        <p className="error-message">{error}</p>
        <Link to="/" className="btn btn-primary">
          Nueva Búsqueda
        </Link>
      </div>
    );
  }

  return (
    <div className="page results-page">
      <h2>
        Resultados para "{query}" ({results.length})
      </h2>

      <div className="results-list">
        {results.length === 0 ? (
          <div className="empty-state">
            <FaBoxOpen className="empty-icon" />
            <p>Vaya, no encontramos productos que coincidan con "{query}".</p>
            <Link to="/" className="btn btn-primary">
              Buscar de Nuevo
            </Link>
          </div>
        ) : (
          results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </div>
    </div>
  );
}

export default ResultsPage;
