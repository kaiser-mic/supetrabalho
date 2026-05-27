import React, { useState, useEffect } from 'react';

function Main() {
  const [personagens, setPersonagens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    const buscarPersonagens = async () => {
      try {
        // ID 3588 é o código oficial de Soul Eater no MyAnimeList
        const response = await fetch('https://api.jikan.moe/v4/anime/3588/characters');
        const data = await response.json();
        
        // Limitamos aos primeiros 12 personagens para o layout ficar alinhado
        setPersonagens(data.data.slice(0, 12));
        setLoading(false);
      } catch (error) {
        setErro("Falha ao consultar a API das almas.");
        setLoading(false);
      }
    };

    buscarPersonagens();
  }, []);

  return (
    <main className="container my-5">
      <h1 className="text-center p-3 mb-4 text-dark">Alunos e Professores</h1>
      
      {loading && (
        <div className="text-center my-5">
          <div className="spinner-border text-danger" role="status">
            <span className="visually-hidden">A carregar...</span>
          </div>
        </div>
      )}

      {erro && (
        <div className="alert alert-danger text-center" role="alert">
          {erro}
        </div>
      )}

      <div className="row">
        {!loading && !erro && personagens.map((p) => (
          <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={p.character.mal_id}>
            <div className="card h-100 shadow-sm border-0">
              <img 
                src={p.character.images.jpg.image_url} 
                className="card-img-top" 
                alt={p.character.name} 
                style={{ height: '320px', objectFit: 'cover' }}
              />
              <div className="card-body text-center bg-light">
                <h5 className="card-title text-dark">{p.character.name}</h5>
                <span className="badge bg-secondary">{p.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}

export default Main