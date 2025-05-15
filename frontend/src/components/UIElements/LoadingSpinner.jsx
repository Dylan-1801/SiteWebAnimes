import React from "react";
import "./LoadingSpinner.css";

// composant de chargement
// utilisé pour afficher un spinner pendant le chargement des données
const Spinner = () => (
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
    }}
  >
    <div className="spinner"></div>
  </div>
);

export default Spinner;
