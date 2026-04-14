import { useParams, useNavigate } from "react-router-dom";

function Projet2() {
  // 1. On recupère le paramètre "nom" qui est dans l'URL
  const { nom } = useParams();
  // 2. On prépare l'outil pour naviguer (redirection)
  const navigate = useNavigate();

  return (
    <div
      style={{
        padding: "20px",
        border: "2px solid orange",
        borderRadius: "10px",
      }}
    >
      <h2>Exercice 2 : Les hooks de navigation</h2>

      <div style={{ margin: "20px 0", fontSize: "1.2rem" }}>
        Bienvenue sur le profil de ={" "}
        <strong style={{ color: "orange" }}>{nom}</strong>
      </div>

      <p>
        Ce texte change selon ce que tu écris dans l'adresse du navigateur !
      </p>
      {/* Bouton pour retourner à l'accueil via le code (useNavigate) */}
      <button
        onClick={() => navigate("/")}
        style={{
          padding: "10px",
          cursor: "pointer",
          backgroundColor: "#646cff",
          color: "White",
          border: "none",
          borderRadius: "5px",
        }}
      >
        Retour à l'Accueil
      </button>
    </div>
  );
}
export default Projet2;
