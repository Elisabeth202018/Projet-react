function Navbar({ changerPage }) {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "10px 50px",
        backgroundColor: "#242424",
        color: "white",
      }}
    >
      <div style={{ fontWeight: "bold", fontSize: "20px" }}>Schecode</div>

      <ul
        style={{ display: "flex", listStyle: "none", gap: "20px", margin: 0 }}
      >
        {/* On utilise la fonction recue en 'props' */}
        <li
          style={{ cursor: "pointer" }}
          onClick={() => changerPage("accueil")}
        >
          Accueil
        </li>
        <li style={{ cursor: "pointer" }} onClick={() => changerPage("profil")}>
          Profil
        </li>
        <li
          style={{ cursor: "pointer" }}
          onClick={() => changerPage("paramètres")}
        >
          Paramètres
        </li>
      </ul>
      <button onClick={() => alert("Déconnexion...")}>Déconnexion</button>
    </nav>
  );
}
export default Navbar;
