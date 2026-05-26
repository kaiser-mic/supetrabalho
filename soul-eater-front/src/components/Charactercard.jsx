import React from 'react';

const CharacterCard = ({ character }) => {
  return (
    <div className="card">
      <img src={character.character.images.jpg.image_url} alt={character.character.name} />
      <h3>{character.character.name}</h3>
      <p><strong>Papel:</strong> {character.role}</p>
    </div>
  );
};

export default CharacterCard;