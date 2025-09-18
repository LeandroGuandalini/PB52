import { useState } from "react";
import CardLivro from "../../components/CardLivro/CardLivro";
import styles from "./Home.module.css";
import { useSwipeGesture } from "../../hooks/useSwipeGesture";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [busca, setBusca] = useState("");
  const [livros, setLivros] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const buscarLivros = async () => {
    if (!busca.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(
          busca
        )}&maxResults=20`
      );
      const data = await res.json();
      setLivros(data.items || []);
    } catch (error) {
      console.error("Erro ao buscar Livros: ", error);
      setLivros([]);
    } finally {
      setLoading(false);
    }
  };

  const swipeHandlers = useSwipeGesture(
    () => navigate("/estante"),
    () => {}
  );

  return (
    <main
      className={styles.main}
      {...swipeHandlers}
      onTouchStart={swipeHandlers.handleTouchStart}
      onTouchEnd={swipeHandlers.handleTouchEnd}
    >
      <h1 className={styles.titulo}>Explorador de Livros</h1>
      <div className={styles.buscarContainer}>
        <input
          type="text"
          placeholder="Busque por título, autor ou palavra-chave"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className={styles.input}
          onKeyDown={(e) => e.key === "Enter" && buscarLivros()}
        />
        <button onClick={buscarLivros} className={styles.botao}>
          Buscar
        </button>
      </div>
      {loading && <p className={styles.loading}>Carregando Resultados...</p>}

      <section className={styles.grid}>
        {livros.length === 0 && !loading && (
          <div className={styles.placeholder}>
            <p>Busque por livros para começar</p>
            <p className={styles.swipeHint}>
              Deslize para a esquerda para acessar sua estante
            </p>
          </div>
        )}
        {livros.map((livro) => (
          <CardLivro key={livro.id} livro={livro} />
        ))}
      </section>
    </main>
  );
}
