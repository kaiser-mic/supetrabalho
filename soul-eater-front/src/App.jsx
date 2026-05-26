import React from 'react';
import Header from './components/Header';
import CharacterList from './components/CharacterList';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <CharacterList />
      </main>
    </div>
  );
}

export default App;