import React, { useState } from "react";
import imagenRickMorty from "./img/rick-morty.png";
import Characters from "./components/Characters";
import "./App.css";

const App = () => {
  const [characters, setCharacters] = useState(null);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const fetchCharacters = async (page = 1, name = "") => {
    try {
      const url = name
        ? `https://rickandmortyapi.com/api/character/?name=${name}&page=${page}`
        : `https://rickandmortyapi.com/api/character/?page=${page}`;
      const api = await fetch(url);
      const data = await api.json();

      if (data.results) {
        setCharacters(data.results);
      } else {
        setCharacters([]); 
      }
    } catch (error) {
      console.error("Error al obtener personajes:", error);
    }
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
    fetchCharacters(1, e.target.value);
    setPage(1);
  };

  const nextPage = () => {
    const newPage = page + 1;
    setPage(newPage);
    fetchCharacters(newPage, search);
  };

  const prevPage = () => {
    if (page > 1) {
      const newPage = page - 1;
      setPage(newPage);
      fetchCharacters(newPage, search);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1 className="title">Rick & Morty</h1>

        {!characters ? (
          <>
            <img src={imagenRickMorty} alt="Rick & Morty" className="img-home" />
            <br />
            <button onClick={() => fetchCharacters()} className="btn-search">
              Cargar personajes
            </button>
          </>
        ) : (
          <>
            <div className="search-container">
              <input
                type="text"
                value={search}
                onChange={handleSearch}
                placeholder="Buscar personaj"
                className="search-input"
              />
            </div>

            <Characters characters={characters} setCharacters={setCharacters} />

            <div className="pagination">
              <button
                onClick={prevPage}
                disabled={page === 1}
                className="btn-pagination"
              >
                Anterior
              </button>
              <span>Página {page}</span>
              <button onClick={nextPage} className="btn-pagination">
                Siguiente
              </button>
            </div>
          </>
        )}
      </header>
    </div>
  );
};

export default App;
