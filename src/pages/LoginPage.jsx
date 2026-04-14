import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // On appelle le cerveau

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useAuth(); // On récupère la fonction pour se connecter
  const navigate = useNavigate();

  const gererConnexion = (e) => {
    e.preventDefault();
    if (email.trim() !== "" && password.trim() !== "") {
      login("Pola Reine"); // On stocke le nom dans le contexte global

      alert("Bienvenue Pola Reine !");
      navigate("/"); // On va vers le dashboard
    } else {
      alert("Veillez remplir tous les champs !");
    }
    const handleSignIn = (e) => {
      e.preventDefault();
      if (email === "pola@exemple.com" && password === "123456") {
        login("Pola Reine");

        navigate("/");
      } else {
        alert("Email ou mot de passe incorrect");
      }
    };
  };

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1>Connexion</h1>
      <form onSubmit={gererConnexion}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: "10px", marginRight: "10px" }}
        />

        <input
          type="password"
          placeholder="Password"
          value={email}
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: "10px", marginRight: "10px" }}
        />
        <button
          type="submit"
          style={{ padding: "10px 20px", cursor: "pointer" }}
        >
          Se Connecter
        </button>
      </form>
    </div>
  );
}

export default LoginPage;
