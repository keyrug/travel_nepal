import React from "react";
import { Link } from "react-router-dom";
import "./Card.css";

const stripHtml = (html) => {
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = html;
  return tempDiv.textContent || tempDiv.innerText || "";
};

const AttractionCard = ({ attraction }) => {
  const plainText = stripHtml(attraction.description || "");
  const shortDesc = plainText.split(" ").slice(0, 15).join(" ") + "...";
  return (
    <div className="card hover-card">
      <img
        src={attraction.image || "/no-image.png"}
        alt={attraction.name}
        className="card-img"
      />
      <div className="card-content">
        <h3>{attraction.name}</h3>
        <p>{shortDesc}</p>
        <Link to={`/attraction/${attraction._id}`} className="see-more">
          See more
        </Link>
      </div>
    </div>
  );
};

export default AttractionCard;
