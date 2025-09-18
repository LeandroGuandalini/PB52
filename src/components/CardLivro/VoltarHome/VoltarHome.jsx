import { Link } from "react-router-dom";
import styles from "./VoltarHome.module.css";

export default function VoltarHome() {
  return (
    <Link to="/" className={styles.voltarHome}>
      ← Voltar para Home
    </Link>
  );
}
