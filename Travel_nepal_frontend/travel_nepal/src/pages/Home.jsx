import React, { useEffect, useState } from "react";
import "../styles/Home.css";
import API from "../api";
import { Link } from "react-router-dom";
import AttractionCard from "../components/AttractionCard";
import PlaceCard from "../components/PlaceCard";
import SectionDivider from "../components/SectionDivider";

const Home = () => {
  const [places, setPlaces] = useState([]);
  const [attractions, setAttractions] = useState([]);
  useEffect(() => {
    const shuffle = (array) => [...array].sort(() => Math.random() - 0.5);
    API.get("/places").then((res) => {
      const shuffled = shuffle(res.data);
      setPlaces(shuffled.slice(0, 8));
    });
    API.get("/attractions").then((res) => {
      const shuffled = shuffle(res.data);

      setAttractions(shuffled.slice(0, 4));
    });
  }, []);
  return (
    <div className="home">
      <div className="hero-section">
        <img
          src="/hero.jpg" // replace with your actual image path
          alt="Explore Nepal"
          className="hero-image"
        />
        <div className="hero-overlay">
          <h1>Discover the Beauty of Nepal</h1>
          <p>
            Romantic escapes, hidden gems, and unforgettable journeys await.
          </p>
        </div>
      </div>

      <h2>Explore Places</h2>
      <div className="grid grid-2-row">
        {places.map((place) => (
          <PlaceCard key={place._id} place={place} />
        ))}
      </div>
      <Link to="/places" className="see-all-btn">
        See All Places
      </Link>
      <SectionDivider />
      <h2>Top Attractions</h2>
      <div className="grid grid-1-row">
        {attractions.map((attraction) => (
          <AttractionCard key={attraction._id} attraction={attraction} />
        ))}
      </div>
      <Link to="/attractions" className="see-all-btn">
        See All Attractions
      </Link>
    </div>
  );
};

export default Home;
