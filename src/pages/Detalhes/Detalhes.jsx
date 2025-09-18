import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import styles from "./Detalhes.module.css";
import { useSwipeGesture } from "../../hooks/useSwipeGesture";
import CameraScanner from "../../components/CameraScanner/CameraScanner";

export default function Detalhes() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [livro, setLivro] = useState(null);
  const [loading, setLoading] = useState(true);
  const [estaNaEstante, setEstaNaEstante] = useState(false);
  const [showScanner, setShowScanner] = useState(false);

  const swipeHandlers = useSwipeGesture(
    () => navigate(-1),
    () => navigate(-1)
  );

  useEffect(() => {
    async function fetchLivro() {
      setLoading(true);
      try {
        const res = await fetch(
          `https://www.googleapis.com/books/v1/volumes/${id}`
        );
        const data = await res.json();
        setLivro(data);

        const estante = JSON.parse(
          localStorage.getItem("estanteLivros") || "[]"
        );
        const existe = estante.some((l) => l.id === id);
        setEstaNaEstante(existe);
      } catch (error) {
        console.error("Erro ao carregar detalhes: ", error);
      } finally {
        setLoading(false);
      }
    }

    fetchLivro();
  }, [id]);

  const adicionarOuRemoverDaEstante = () => {
    const estante = JSON.parse(localStorage.getItem("estanteLivros") || "[]");

    if (estaNaEstante) {
      const novaEstante = estante.filter((l) => l.id !== id);
      localStorage.setItem("estanteLivros", JSON.stringify(novaEstante));
      setEstaNaEstante(false);
      alert("Livro removido da estante!");
    } else {
      if (estante.some((l) => l.id === id)) {
        alert("Este livro já está na sua estante!");
        return;
      }

      const novaEstante = [...estante, livro];
      localStorage.setItem("estanteLivros", JSON.stringify(novaEstante));
      setEstaNaEstante(true);
      alert("Livro adicionado à estante!");
    }
  };

  const handleScan = (barcode) => {
    setShowScanner(false);
    fetch(`https://www.googleapis.com/books/v1/volumes?q=isbn:${barcode}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.items && data.items.length > 0) {
          setLivro(data.items[0]);
        } else {
          alert("Livro não encontrado para este código de barras");
        }
      })
      .catch((error) => {
        console.error("Erro ao buscar livro:", error);
        alert("Erro ao buscar livro");
      });
  };

  if (loading) return <p className={styles.loading}>Carregando detalhes...</p>;

  if (!livro || livro.error) {
    return <p className={styles.erro}>Livro não encontrado.</p>;
  }

  const info = livro.volumeInfo;

  return (
    <main
      className={styles.main}
      {...swipeHandlers}
      onTouchStart={swipeHandlers.handleTouchStart}
      onTouchEnd={swipeHandlers.handleTouchEnd}
    >
      <Link to="/" className={styles.voltar}>
        &larr; Voltar
      </Link>

      <h1 className={styles.titulo}>
        {info.title || "Título não disponível."}
      </h1>

      <p className={styles.autor}>
        {info.authors?.join(", ") || "Autor desconhecido"}
      </p>

      <div className={styles.capaContainer}>
        <img
          src={info.imageLinks?.thumbnail || "https://placehold.co/128x192"}
          alt={info.title || "Capa do Livro."}
          className={styles.capa}
        />

        <button
          className={`${styles.estanteBtn} ${
            estaNaEstante ? styles.remover : styles.adicionar
          }`}
          onClick={adicionarOuRemoverDaEstante}
        >
          {estaNaEstante ? "Remover da Estante" : "Adicionar à Estante"}
        </button>

        <button
          className={styles.scanButton}
          onClick={() => setShowScanner(true)}
          style={{
            marginTop: "1rem",
            padding: "10px 20px",
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          📷 Escanear Código de Barras
        </button>
      </div>

      <div className={styles.infoAdicional}>
        {info.publishedDate && (
          <p className={styles.infoItem}>
            <strong>Publicação:</strong> {info.publishedDate}
          </p>
        )}

        {info.publisher && (
          <p className={styles.infoItem}>
            <strong>Editora:</strong> {info.publisher}
          </p>
        )}

        {info.pageCount && (
          <p className={styles.infoItem}>
            <strong>Páginas:</strong> {info.pageCount}
          </p>
        )}
      </div>

      <div
        className={styles.descricao}
        dangerouslySetInnerHTML={{
          __html: info.description || "<i>Sem descrição</i>",
        }}
      ></div>

      <p className={styles.swipeHint}>Deslize para qualquer lado para voltar</p>

      {/* Renderizar o CameraScanner quando showScanner for true */}
      {showScanner && (
        <CameraScanner
          onScan={handleScan}
          onClose={() => setShowScanner(false)}
        />
      )}
    </main>
  );
}
