import { Suspense, useEffect, useRef } from "react";
import { useState } from "react";

function Cache() {
  const [search, setSearch] = useState("");
  const [data, setData] = useState([]);
  const [pokemon, setPokemon] = useState({});
  const cache = useRef({});

  async function apicallmount() {
    const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
    const jsonData = await res.json();
    await new Promise((resolve) => resolve(setData(jsonData.results)));
    console.log(jsonData.results);
  }

  async function searchByName() {
    if (cache.current[search]) {
      setPokemon(cache.current[search]);
      return;
    }
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${search}`);
    const jsonData = await res.json();
    setPokemon(jsonData);
    cache.current[search] = jsonData;
    console.log(cache.current);
    return;
  }

  useEffect(() => {
    apicallmount();
  }, []);

  return (
    <div>
      <h1>Cache Example</h1>
      <ul>
        {data.map((item) => (
          <li key={item.name}>{item.name}</li>
        ))}
      </ul>
      <hr />
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button onClick={searchByName}>🔍</button>
      <div>
        {pokemon && (
          <div>
            <p>Name: {pokemon.name}</p>
            <p>ID: {pokemon.id}</p>
            <p>Weight: {pokemon.weight}</p>
            <p>Height: {pokemon.height}</p>
            <img src={pokemon.sprites?.front_default} alt="" />
          </div>
        )}
      </div>
    </div>
  );
}
export default Cache;
