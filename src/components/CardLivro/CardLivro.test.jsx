import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import CardLivro from "./CardLivro";

const mockLivro = {
  id: "1",
  volumeInfo: {
    title: "Test Book",
    authors: ["Author 1", "Author 2"],
    imageLinks: { thumbnail: "test.jpg" },
  },
};

describe("CardLivro", () => {
  test("renderiza informações do livro corretamente", () => {
    render(
      <BrowserRouter>
        <CardLivro livro={mockLivro} />
      </BrowserRouter>
    );

    expect(screen.getByText("Test Book")).toBeInTheDocument();
    expect(screen.getByText("Author 1, Author 2")).toBeInTheDocument();
    expect(screen.getByAltText("Test Book")).toHaveAttribute("src", "test.jpg");
    expect(screen.getByText("Ver detalhes")).toHaveAttribute(
      "href",
      "/livro/1"
    );
  });

  test("exibe autor desconhecido quando não há autores", () => {
    const livroSemAutor = {
      ...mockLivro,
      volumeInfo: { ...mockLivro.volumeInfo, authors: undefined },
    };

    render(
      <BrowserRouter>
        <CardLivro livro={livroSemAutor} />
      </BrowserRouter>
    );

    expect(screen.getByText("Autor desconhecido")).toBeInTheDocument();
  });

  test("usa imagem placeholder quando não há thumbnail", () => {
    const livroSemImagem = {
      ...mockLivro,
      volumeInfo: { ...mockLivro.volumeInfo, imageLinks: undefined },
    };

    render(
      <BrowserRouter>
        <CardLivro livro={livroSemImagem} />
      </BrowserRouter>
    );

    expect(screen.getByAltText("Test Book")).toHaveAttribute(
      "src",
      "https://placehold.co/128x192"
    );
  });
});
