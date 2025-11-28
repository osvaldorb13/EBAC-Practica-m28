import Header from './components/Header';
import SearchResults from './components/SearchResults';
import Library from './components/Library';
import SearchBar from './components/SearchBar';
import './App.css';
import { useState, useEffect } from 'react';



import keepTheFaith from './img/Keep-The-Faith.webp';
import useYourIllusion from './img/Use-Your-Illusion-I.webp';
import OneDay from './img/One-Day.webp';

function App() {
  const [songs] = useState([
    {
      id: 1,
      title: "I Want You",
      artist: "Bon Jovi",
      album: "Keep the Faith",
      image: keepTheFaith,
    },
    {
      id: 2,
      title: "November Rain",
      artist: "Guns N' Roses",
      album: "Use Your Illusion I",
      image: useYourIllusion,
    },
    {
      id: 3,
      title: "One Day",
      artist: "Mofjell",
      album: "One Day (Epic Version)",
      image: OneDay,
    },
  ]);

  const [library, setLibrary] = useState([]);

  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredSongs = songs.filter(song => song.title.toLowerCase().includes(searchQuery.toLowerCase()));

  const addToLibrary = (song) => {
  if (library.some(s => s.id === song.id)) {
    alert('Esta canción ya está en tu biblioteca');
    return;
  }
  setLibrary([...library, song]);
};

  useEffect(() => {
    console.log("La biblioteca se ha actualizado");
  }, [library]);

  return (
    <div className="App">
      <Header appTitle = "Biblioteca Musical"/>
      
      <SearchBar setSearchQuery={setSearchQuery} />

      <SearchResults songs={filteredSongs} addToLibrary={addToLibrary}/>

      <Library songs={library}/>
    </div>
  );
}

export default App;
