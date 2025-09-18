import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Home from "./Home";
import { act } from "react";

global.fetch = jest.fn();

describe("Home", () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  test("renderiza corretamente o título e o campo de busca", () => {
    render(<Home />);

    expect(screen.getByText("Explorador de Livros")).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Busque por título, autor ou palavra-chave")
    ).toBeInTheDocument();
    expect(screen.getByText("Buscar")).toBeInTheDocument();
  });

  test("busca livros ao clicar no botão", async () => {
    const mockResponse = {
      items: [
        {
          id: "1",
          volumeInfo: {
            title: "Mock Book",
            authors: ["Mock Author"],
            imageLinks: { thumbnail: "mock.jpg" },
          },
        },
      ],
    };

    fetch.mockResolvedValueOnce({
      json: async () => mockResponse,
    });

    render(<Home />);

    const input = screen.getByPlaceholderText(
      "Busque por título, autor ou palavra-chave"
    );
    const button = screen.getByText("Buscar");

    await act(async () => {
      fireEvent.change(input, { target: { value: "test" } });
      fireEvent.click(button);
    });

    await waitFor(() => {
      expect(screen.getByText("Mock Book")).toBeInTheDocument();
      expect(screen.getByText("Mock Author")).toBeInTheDocument();
    });
  });

  test("exibe mensagem de carregamento durante a busca", async () => {
    let resolvePromise;
    const promise = new Promise((resolve) => {
      resolvePromise = resolve;
    });

    fetch.mockReturnValueOnce(promise);

    render(<Home />);

    const input = screen.getByPlaceholderText(
      "Busque por título, autor ou palavra-chave"
    );
    const button = screen.getByText("Buscar");

    await act(async () => {
      fireEvent.change(input, { target: { value: "test" } });
      fireEvent.click(button);
    });

    expect(screen.getByText("Carregando Resultados...")).toBeInTheDocument();

    await act(async () => {
      resolvePromise({
        json: async () => ({ items: [] }),
      });
    });
  });

  test("busca livros ao pressionar Enter no campo de busca", async () => {
    const mockResponse = {
      items: [
        {
          id: "1",
          volumeInfo: {
            title: "Enter Test Book",
            authors: ["Enter Test Author"],
            imageLinks: { thumbnail: "enter-test.jpg" },
          },
        },
      ],
    };

    fetch.mockResolvedValueOnce({
      json: async () => mockResponse,
    });

    render(<Home />);

    const input = screen.getByPlaceholderText(
      "Busque por título, autor ou palavra-chave"
    );

    await act(async () => {
      fireEvent.change(input, { target: { value: "test" } });
      fireEvent.keyDown(input, { key: "Enter", code: "Enter" });
    });

    await waitFor(() => {
      expect(screen.getByText("Enter Test Book")).toBeInTheDocument();
    });
  });
});
