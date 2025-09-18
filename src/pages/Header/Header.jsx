import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import styles from "./Header.module.css";
import { useAuth } from "../../contexts/AuthContext";

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false);
  const { currentUser, logout } = useAuth();

  const handleLogout = () => {
    logout();
    setMenuAberto(false);
  };

  const toggleMenu = () => {
    setMenuAberto(!menuAberto);
  };

  return (
    <header className={styles.header}>
      <button className={styles.menuHamburguer} onClick={toggleMenu}>
        ☰
      </button>
      <nav className={`${styles.nav} ${menuAberto ? styles.navAberto : ""}`}>
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? styles.active : "")}
          onClick={() => setMenuAberto(false)}
        >
          Home
        </NavLink>
        <NavLink
          to="/estante"
          className={({ isActive }) => (isActive ? styles.active : "")}
          onClick={() => setMenuAberto(false)}
        >
          Estante Virtual
        </NavLink>
        {currentUser ? (
          <>
            <span className={styles.userName}>Olá, {currentUser.name}</span>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleLogout();
              }}
              className={styles.logoutBtn}
            >
              Sair
            </a>
          </>
        ) : (
          <a href="/login.html" className={styles.loginLink}>
            Login
          </a>
        )}
      </nav>
      {menuAberto && (
        <div className={styles.overlay} onClick={() => setMenuAberto(false)} />
      )}
    </header>
  );
}
