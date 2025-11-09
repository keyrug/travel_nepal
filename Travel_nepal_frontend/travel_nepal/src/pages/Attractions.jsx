import React, { useEffect, useState } from "react";
import API from "../api";
import AttractionCard from "../components/AttractionCard";
import GoToTop from "../components/GoToTop";
import "../styles/Pages.css";
const Attractions = () => {
  const [attractions, setAttractions] = useState([]);

  useEffect(() => {
    API.get("/attractions").then((res) => setAttractions(res.data));
  }, []);

  return (
    <div className="page-container">
      <h2>All Attractions</h2>
      <div className="card-list">
        {attractions.map((attraction) => (
          <AttractionCard key={attraction._id} attraction={attraction} />
        ))}
      </div>
      <p className="end-of-results">— End of Results —</p>
      <GoToTop />
    </div>
  );
};

export default Attractions;
