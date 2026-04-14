import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Welcome from "./components/Welcome";
import Profile from "./components/Profile";
import { CustomInput, ActionButton } from "./components/FormElements";
import Login from "./components/Login";
import Dashboard from "./pages/Dashboard";
import Projet2 from "./pages/Projet2";
import Projet1 from "./pages/Projet1";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/projet1" element={<Projet1 />} />
          <Route path="/projet2/:nom" element={<Projet2 />} />
          <Route path="/profil" element={<Profile />} />
          <Route
            path="/formulaire"
            element={
              <div>
                <h2>Mon Formulaire</h2>
                <CustomInput label="Nom" placeholder="Entre ton nom" />
                <ActionButton text="Envoyer" color="blue" />
              </div>
            }
          />
          <Route path="*" element={<h1>Page non trouvée (404)</h1>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
