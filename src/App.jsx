import { useState } from "react";
import Navbar from "./components/Navbar";
import { CustomInput, ActionButton } from "./components/FormElements";
import Welcome from "./components/Welcome";
import Profile from "./components/Profile";

function App() {
  const [page, setPage] = useState("accueil");
  const [email, setEmail] = useState(""); // Creation de la memoire pour l'email
  const [password, setPassword] = useState("");

  return (
    <div style={{ textAlign: "center" }}>
      <Navbar changerPage={setPage} />

      <div style={{ padding: "20px" }}>
        {page === "accueil" && (
          <div>
            <Welcome />
            <Profile />
            <div style={{ maxWidth: "300px", margin: "20px auto" }}>
              <CustomInput
                label="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <CustomInput
                label="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <ActionButton text="Se connecter" color="#646cff" />
            </div>
          </div>
        )}

        {/* Condition d'affichage Profil */}
        {page === "profil" && (
          <div
            style={{
              padding: "50px",
              background: "#f9f9f9",
              borderRadius: "10px",
            }}
          >
            <h2>Mon profil professionnel</h2>
            <Profile />
            <p>
              <strong>Nom :</strong> Pola Reine
            </p>
            <p>
              <strong>Etudes :</strong> Licence 2 Informatique - Université de
              Youndé 1
            </p>
            <button onClick={() => setPage("accueil")}>Retour</button>
          </div>
        )}

        {/*Condition d'affichage des paramètres*/}
        {page == "Paramètres" && (
          <div>
            <h2>Paramètres</h2>
            <p>Ici, tu pourras changer le mode sombre ou la langue.</p>
            <ActionButton text="Passer en mode sombre" color="black" />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
