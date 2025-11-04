// src/services/api.js

// Lee la URL de la API desde las variables de entorno (para el despliegue)
// o usa localhost:5000 como valor por defecto para desarrollo.
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

/**
 * Busca productos en la API.
 * Corresponde al endpoint: /api/items?q=:query
 */
export const searchItems = async (query) => {
  try {
    const response = await fetch(
      `${BASE_URL}/items?q=${encodeURIComponent(query)}`
    );
    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status}: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error en searchItems:", error);
    throw error; // Propaga el error para que el componente lo maneje
  }
};

/**
 * Obtiene el detalle de un solo producto por su ID.
 * Corresponde al endpoint: /api/items/:id
 */
export const getItemById = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/items/${id}`);
    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status}: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error en getItemById:", error);
    throw error;
  }
};

/**
 * Registra una nueva compra.
 * Corresponde al endpoint: /api/addSale
 */
export const addSale = async (productId) => {
  try {
    const response = await fetch(`${BASE_URL}/addSale`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ productId: productId }),
    });
    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status}: ${response.statusText}`);
    }
    return await response.json(); // Debería devolver true o false
  } catch (error) {
    console.error("Error en addSale:", error);
    throw error;
  }
};

/**
 * Obtiene el historial de compras.
 * Corresponde al endpoint: /api/sales/
 */
export const getSales = async () => {
  try {
    const response = await fetch(`${BASE_URL}/sales/`);
    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status}: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error en getSales:", error);
    throw error;
  }
};
