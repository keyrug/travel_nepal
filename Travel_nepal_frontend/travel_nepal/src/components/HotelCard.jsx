// import React from "react";
// import "./Card.css";

// const HotelCard = ({ hotel }) => (
//   <div className="card">
//     <h3>{hotel.name}</h3>
//     <p>{hotel.priceRange}</p>
//   </div>
// );

// export default HotelCard;

import React, { useState } from "react";
import "../styles/HotelCard.css";

const HotelCard = ({ hotel }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`hotel-card ${expanded ? "expanded" : ""}`}
      onClick={() => setExpanded(!expanded)}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <img
        src={hotel.image || "/no-image.png"}
        alt={hotel.name}
        className="hotel-image"
      />
      <h3>{hotel.name}</h3>
      <p>
        <strong>Tole: </strong>
        {hotel.location}
      </p>
      {expanded && (
        <div className="hotel-details">
          <p>
            <strong>Price:</strong> {hotel.priceRange}
          </p>
          <p>
            <strong>Contact:</strong> {hotel.contact}
          </p>
          <div
            className="rich-description1"
            dangerouslySetInnerHTML={{ __html: hotel.description }}
          />
        </div>
      )}
    </div>
  );
};

export default HotelCard;
