import React from "react";
import "./Card.css";
import { Link } from "react-router-dom";

const stripHtml = (html) => {
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = html;
  return tempDiv.textContent || tempDiv.innerText || "";
};

const PlaceCard = ({ place }) => {
  const plainText = stripHtml(place.description || "");
  const shortDesc = plainText.split(" ").slice(0, 20).join(" ") + "...";

  return (
    <div className="card hover-card">
      <img
        src={place.image || "/no-image.png"}
        alt={place.name}
        className="card-img"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "/no-image.png";
        }}
      />
      <div className="card-content">
        <h3>{place.name}</h3>
        <p>{shortDesc}</p>
        <Link to={`/place/${place._id}`} className="see-more">
          See more
        </Link>
      </div>
    </div>
  );
};

export default PlaceCard;
