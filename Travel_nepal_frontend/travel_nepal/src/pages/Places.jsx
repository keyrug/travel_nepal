import React, { useEffect, useState } from "react";
import API from "../api";
import PlaceCard from "../components/PlaceCard";
import GoToTop from "../components/GoToTop";
import "../styles/Pages.css"

const Places = () => {
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    API.get("/places").then((res) => setPlaces(res.data));
  }, []);

  return (
    <div className="page-container">
      <h2>All Places</h2>
      <div className="card-list">
        {places.map((place) => (
          <PlaceCard key={place._id} place={place} />
        ))}
      </div>
      <p className="end-of-results">— End of Results —</p>
      <GoToTop />
    </div>
  );
};

export default Places;
