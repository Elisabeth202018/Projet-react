import React from "react";
import { Link } from "react-router-dom";

function Welcome() {
  return (
    <div>
      <h1>Salut Pola, bienvenue sur React</h1>
      <Link to="/profil">
        <button style={{ padding: "10px", cursor: "pointer" }}>
          Voir mon profil
        </button>
      </Link>
    </div>
  );
}

export default Welcome;
