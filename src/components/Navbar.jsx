import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth(); // On regarde si un utilisateur existe
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 50px",
        backgroundColor: "#242424",
        color: "white",
      }}
    >
      <div style={{ fontWeight: "bold", fontSize: "20px" }}>SheCode</div>

      <ul
        style={{ display: "flex", listStyle: "none", gap: "20px", margin: 0 }}
      >
        <li>
          <NavLink
            to="/"
            className="nav-link"
            style={({ isActive }) => ({
              color: isActive ? "#646cff" : "white",
              textDecoration: "none",
            })}
          >
            Accueil
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/projet1"
            className="nav-link"
            style={({ isActive }) => ({
              color: isActive ? "#646cff" : "white",
              textDecoration: "none",
            })}
          >
            Projet1
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/projet2"
            className="nav-link"
            style={({ isActive }) => ({
              color: isActive ? "#646cff" : "white",
              textDecoration: "none",
            })}
          >
            Projet2
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/login"
            className="nav-link"
            style={({ isActive }) => ({
              color: isActive ? "#646cff" : "white",
              textDecoration: "none",
            })}
          >
            Connexion
          </NavLink>
        </li>
        <li>
          <NavLink to="/dashboard" className="nav-link">
            Tableau de Bord
          </NavLink>
        </li>
      </ul>

      <div className="auth-section" style={{ color: "white" }}>
        {user ? (
          <>
            <span style={{ color: "#4facfe", fontWeight: "bold" }}>
              Salut, {user} !
            </span>
            <button onClick={logout} style={{ marginLeft: "10px" }}>
              Déconnexion
            </button>
          </>
        ) : (
          <span>Visiteur</span>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
