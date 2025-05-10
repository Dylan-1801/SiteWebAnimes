import { useState, useCallback } from "react";

// Gérer loading et error ici
export const useHttpClient = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Utiliser useCallback pour éviter des boucles infinies
  const sendRequest = useCallback(
    async (url, method = "GET", body = null, headers = {}) => {
      setIsLoading(true);
      try {
        // Ajouter automatiquement le header Content-Type s'il est manquant
        headers = {
          "Content-Type": "application/json",
          ...headers,
        };

        const response = await fetch(url, {
          method,
          body,
          headers,
        });

        const responseData = await response.json();

        if (!response.ok) {
          throw new Error(responseData.message || "Une erreur est survenue.");
        }

        setIsLoading(false);
        return responseData;
      } catch (err) {
        setIsLoading(false);
        setError(err.message || "Quelque chose s'est mal passé.");
        throw err;
      }
    },
    []
  );

  // Fonction pour effacer l'erreur actuelle
  const clearError = () => {
    setError(null);
  };

  // Retourner les éléments du hook : état + fonctions
  return {
    isLoading,
    error,
    sendRequest,
    clearError,
  };
};
