import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Dashboard() {
  const { user } = useContext(AuthContext);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Félicitations {user} !</h1>
      <p>Vous avez réussi l'authentification du projet 3.</p>
      <p>Bienvenue sur votre espace personnel, shecode !</p>
      <div
        style={{ background: "#f0f0f0", padding: "15px", borderRadius: "8px" }}
      >
        <h3>Statistiques</h3>
        <p>Projets terminés : 4</p>
      </div>
    </div>
  );
}

export default Dashboard;
