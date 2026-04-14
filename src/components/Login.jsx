import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Login() {
  // Les states pour stocker les informations
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault(); // Empeche la page de se recharger
    console.log("Bouton cliqué !");
    // Simulation d'une erreur de connexion
    if (email == "" || password == "") {
      setError("Veuillez remplir tous les champs !");
    } else if (password.length < 6) {
      setError("Le mot de passe doit etre au moins 6 caractères.");
    } else {
      setError(""); // On efface l'erreur

      if (login(email, password)) {
        navigate("/dashboard");
      } else {
        setError("Identifiants incorrects");
      }
    }
  };

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "20px",
        borderRadius: "10px",
        width: "300px",
        margin: "20px auto",
      }}
    >
      <h3>Connexion</h3>

      {/* Affichage de l'alerte en cas d'erreur */}
      {error && <p style={{ color: "red", fontSize: "12px" }}> {error}</p>}

      <form onSubmit={handleLogin}>
        <div style={{ marginBottom: "10px" }}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div
          style={{ position: "relative", width: "300px", margin: "10px auto" }}
        >
          <input
            type={"password"}
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "100%", padding: "10px" }}
          />
        </div>
        <button
          onClick={handleLogin}
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#646cff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Se connecter
        </button>
      </form>
    </div>
  );
}

export default Login;
