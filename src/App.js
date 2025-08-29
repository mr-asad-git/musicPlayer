import React from 'react';
import './App.css';
import { SongsList } from './components/SongsList';
import SongCard from './components/SongCard';

function App() {



  return (
    <div>
      <SongCard />
      <SongsList />
    </div>
    
  );
}

export default App;

