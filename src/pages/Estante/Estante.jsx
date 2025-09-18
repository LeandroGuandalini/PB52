import { useEffect, useState } from "react";
import CardLivro from "../../components/CardLivro/CardLivro";
import styles from "./Estante.module.css";
import { useSwipeGesture } from "../../hooks/useSwipeGesture";
import { useNavigate } from "react-router-dom";
import VoltarHome from "../../components/CardLivro/VoltarHome/VoltarHome";

export default function Estante() {
  const [livrosSalvos, setLivrosSalvos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const salvo = localStorage.getItem("estanteLivros");
    if (salvo) {
      setLivrosSalvos(JSON.parse(salvo));
    }
  }, []);

  const swipeHandlers = useSwipeGesture(
    () => {},
    () => navigate("/")
  );

  return (
    <main
      className={styles.main}
      {...swipeHandlers}
      onTouchStart={swipeHandlers.handleTouchStart}
      onTouchEnd={swipeHandlers.handleTouchEnd}
    >
      <VoltarHome />

      <h1 className={styles.titulo}>Minha Estante Virtual</h1>
      {livrosSalvos.length === 0 && (
        <div className={styles.placeholder}>
          <p>Você não salvou nenhum livro ainda.</p>
          <p className={styles.swipeHint}>
            Deslize para a direita para voltar à busca
          </p>
        </div>
      )}
      <section className={styles.grid}>
        {livrosSalvos.map((livro) => (
          <CardLivro key={livro.id} livro={livro} />
        ))}
      </section>
    </main>
  );
}
