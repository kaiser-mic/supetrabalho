import React, { useState, useEffect } from 'react';
import CharacterCard from './CharacterCard';

const CharacterList = () => {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.jikan.moe/v4/anime/263/characters')
      .then(response => response.json())
      .then(data => {
        setCharacters(data.data.slice(0, 12));
        setLoading(false);
      })
      .catch(error => {
        console.error("Erro ao buscar as almas na API:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="loading">Sincronizando as almas... (Carregando)</p>;
  }

  return (
    <div className="character-list">
      {characters.map((char) => (
        <CharacterCard key={char.character.mal_id} character={char} />
      ))}
    </div>
  );
};

export default CharacterList;