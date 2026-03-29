"use client";

import { useState, useEffect } from "react";

const API_KEY = "4757aa9675216fd19b1338b289ac8afe";

export default function Home() {
  const [user, setUser] = useState<string | null>(null);
  const [inputUser, setInputUser] = useState("");
  const [filmes, setFilmes] = useState<any[]>([]);
  const [busca, setBusca] = useState("");
  const [lista, setLista] = useState<any[]>([]);

  // 🔥 CARREGAR DADOS SALVOS
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedLista = localStorage.getItem("lista");

    if (savedUser) setUser(savedUser);
    if (savedLista) setLista(JSON.parse(savedLista));
  }, []);

  // 💾 SALVAR DADOS
  useEffect(() => {
    if (user) localStorage.setItem("user", user);
    localStorage.setItem("lista", JSON.stringify(lista));
  }, [user, lista]);

  const buscarFilmes = async () => {
    const res = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${busca}`
    );
    const data = await res.json();
    setFilmes(data.results);
  };

  const adicionarLista = (filme: any) => {
    if (!lista.find((f) => f.id === filme.id)) {
      setLista([...lista, filme]);
    }
  };

  const sair = () => {
    localStorage.clear();
    setUser(null);
    setLista([]);
  };

  // 🔐 TELA DE LOGIN
  if (!user) {
    return (
      <div
        style={{
          background: "#141414",
          color: "white",
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <h1 style={{ color: "red" }}>🎬 IsaFlix</h1>

        <input
          placeholder="Digite seu nome"
          value={inputUser}
          onChange={(e) => setInputUser(e.target.value)}
          style={{ padding: "10px", margin: "10px" }}
        />

        <button
          onClick={() => setUser(inputUser)}
          style={{
            padding: "10px 20px",
            background: "red",
            border: "none",
            color: "white",
          }}
        >
          Entrar
        </button>
      </div>
    );
  }

  // 🎬 TELA PRINCIPAL
  return (
    <div style={{ background: "#141414", color: "white", minHeight: "100vh" }}>
      {/* HEADER */}
      <div
        style={{
          padding: "20px",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <h1 style={{ color: "red" }}>🎬 IsaFlix</h1>

        <div>
          <span>Olá, {user} </span>
          <button onClick={sair} style={{ marginLeft: "10px" }}>
            Sair
          </button>
        </div>
      </div>

      {/* BUSCA */}
      <div style={{ padding: "20px" }}>
        <input
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar filmes..."
          style={{ padding: "10px", width: "70%" }}
        />

        <button onClick={buscarFilmes} style={{ marginLeft: "10px" }}>
          Buscar
        </button>
      </div>

      {/* RESULTADOS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(150px,1fr))",
          gap: "10px",
          padding: "20px",
        }}
      >
        {filmes?.map((item) => (
          <div key={item.id}>
            <img
              src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
              style={{ width: "100%" }}
            />
            <p>{item.title}</p>
            <button onClick={() => adicionarLista(item)}>
              + Minha Lista
            </button>
          </div>
        ))}
      </div>

      {/* ❤️ MINHA LISTA */}
      <div style={{ padding: "20px" }}>
        <h2>❤️ Minha Lista</h2>

        <div style={{ display: "flex", gap: "10px", overflowX: "auto" }}>
          {lista.map((item) => (
            <img
              key={item.id}
              src={`https://image.tmdb.org/t/p/w200${item.poster_path}`}
              style={{ width: "100px" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}