import React, { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Section from "./components/Section/Section";
import {
  fetchTopAlbums,
  fetchNewAlbums,
  fetchSongs,
  fetchFilters,
} from "./api/api";

function App() {
  const [topAlbums, setTopAlbums] = useState([]);
  const [newAlbums, setNewAlbums] = useState([]);
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    const getData = async () => {
      const [top, latest, allSongs] = await Promise.all([
        fetchTopAlbums(),
        fetchNewAlbums(),
        fetchSongs(),
      ]);
      setTopAlbums(top);
      setNewAlbums(latest);
      setSongs(allSongs);
    };
    getData();
  }, []);

  return (
    <div>
      <Navbar searchData={[...topAlbums, ...newAlbums]} />
      <Hero />
      <Section title="Top Albums" data={topAlbums} type="album" />
      <Section title="New Albums" data={newAlbums} type="album" />
      <Section
        title="Songs"
        data={songs}
        filterSource={fetchFilters}
        type="song"
      />
    </div>
  );
}

export default App;