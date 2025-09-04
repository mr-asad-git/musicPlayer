import React from 'react';
import './App.css';
import { SongsList } from './components/SongsList';
import SongCard from './components/SongCard';
import Header from './components/Header';

function App() {


  return (
    <div>
      <Header />
      <SongCard />
      <SongsList title="Songs"/>
      <SongsList title="Trending"/>
    </div>
    
  );
}

export default App;

