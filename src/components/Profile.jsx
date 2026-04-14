import React from "react";

function Profile() {
  const utilisateur = {
    nom: "Pola Reine",
    filiere: "Informatique Niveau 2",
    universite: "Université de Yaoundé 1",
  };

  return (
    <div
      style={{
        padding: "20px",
        border: "1ox solid #ccc",
        borderRadius: "10px",
        marginTop: "20px",
        backgroundColor: "#f9f9f9",
        color: "#333",
      }}
    >
      <img
        src="/photo.jpg"
        alt="Profil"
        style={{
          width: "150px",
          height: "150px",
          borderRadius: "50%",
          objectFit: "cover",
        }}
      />
      <h2>Profil de {utilisateur.nom}</h2>
      <p>
        <strong>Filière :</strong> {utilisateur.filiere}
        <strong>Université :</strong> {utilisateur.universite}
      </p>

      <div style={{ marginTop: "10px", color: "green", fontWeight: "bold" }}>
        statut : Etudiante Active
      </div>
    </div>
  );
}

export default Profile;
