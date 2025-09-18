import { render, screen } from "@testing-library/react";
import Estante from "./Estante";

describe("Estante", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("exibe mensagem quando não há livros na estante", () => {
    render(<Estante />);

    expect(
      screen.getByText("Você não salvou nenhum livro ainda.")
    ).toBeInTheDocument();
  });

  test("exibe livros quando há livros na estante", () => {
    const mockLivros = [
      {
        id: "1",
        volumeInfo: {
          title: "Book 1",
          authors: ["Author 1"],
          imageLinks: { thumbnail: "book1.jpg" },
        },
      },
      {
        id: "2",
        volumeInfo: {
          title: "Book 2",
          authors: ["Author 2"],
          imageLinks: { thumbnail: "book2.jpg" },
        },
      },
    ];

    localStorage.setItem("estanteLivros", JSON.stringify(mockLivros));

    render(<Estante />);

    expect(screen.getByText("Book 1")).toBeInTheDocument();
    expect(screen.getByText("Author 1")).toBeInTheDocument();
    expect(screen.getByText("Book 2")).toBeInTheDocument();
    expect(screen.getByText("Author 2")).toBeInTheDocument();
  });

  test("exibe título da página corretamente", () => {
    render(<Estante />);

    expect(screen.getByText("Minha Estante Virtual")).toBeInTheDocument();
  });
});
