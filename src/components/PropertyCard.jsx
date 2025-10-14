import React from "react";
import "./PropertyCard.css";

function PropertyCard({ property, onClick }) {
  return (
    <div className="card" onClick={onClick}>
      <img src={property.image} alt={property.title} />
      <h3>{property.title}</h3>
      <p>💰 ${property.price}</p>
      <p>🛏️ {property.bedrooms} Bedrooms</p>
      <p>📍 {property.location}</p>
    </div>
  );
}

export default PropertyCard;


