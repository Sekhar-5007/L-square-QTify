import './App.css';
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Section from './components/Section/Section';
import { fetchTopAlbums, fetchNewAlbums } from "./api/api";

function App() {
  const [topAlbums, setTopAlbums] = useState([]);
  const [newAlbums, setNewAlbums] = useState([]);

  useEffect( () => {
    const getAlbums = async () => {
      console.log("Fetching albums...");
      const[top, latest] = await Promise.all([
        fetchTopAlbums(),
        fetchNewAlbums(),
      ]);
      console.log("Top:", top.length, "New:", latest.length);
      setTopAlbums(top);
      setNewAlbums(latest);
    };
    getAlbums();
  }, []);
  return (
    <div >
      
      <Navbar searchData={[...topAlbums, ...newAlbums]} />
      <Hero/>
      <Section title="Top Albums" data={topAlbums} type="album" />
      <Section title="New Albums" data={newAlbums} type="album" />
    </div>
  );
}

export default App;
