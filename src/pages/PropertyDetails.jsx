import React from "react";
import { useParams, Link } from "react-router-dom";
import properties from "../data/properties.js";
import PriceChart from "../components/PriceChart";
import PropertyMap from "../components/PropertyMap";

function PropertyDetails() {
  const { id } = useParams();
  const property = properties.find((p) => p.id === Number(id));

  if (!property) {
    return <p>Property not found.</p>;
  }

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      {/* زر العودة */}
      <Link to="/" style={{ textDecoration: "none", color: "#007bff", marginBottom: "20px", display: "block" }}>
        ← العودة إلى قائمة العقارات
      </Link>
      
      {/* معلومات العقار الأساسية */}
      <div style={{ display: "flex", gap: "30px", marginBottom: "30px", flexWrap: "wrap" }}>
        <div style={{ flex: "1", minWidth: "300px" }}>
          <h2 style={{ color: "#333", marginBottom: "15px" }}>{property.title}</h2>
          <img 
            src={property.image} 
            alt={property.title} 
            style={{ width: "100%", height: "250px", objectFit: "cover", borderRadius: "8px", marginBottom: "15px" }}
          />
          <div style={{ backgroundColor: "#f8f9fa", padding: "20px", borderRadius: "8px" }}>
            <p style={{ fontSize: "18px", margin: "10px 0" }}>
              <strong>💰 السعر:</strong> ${property.price.toLocaleString()}
            </p>
            <p style={{ fontSize: "16px", margin: "10px 0" }}>
              <strong>🛏️ غرف النوم:</strong> {property.bedrooms}
            </p>
            <p style={{ fontSize: "16px", margin: "10px 0" }}>
              <strong>📍 الموقع:</strong> {property.location}
            </p>
          </div>
        </div>
        
        {/* خريطة العقار */}
        <div style={{ flex: "1", minWidth: "300px" }}>
          <PropertyMap properties={properties} selectedProperty={property} />
        </div>
      </div>
      
      {/* مخطط تطور السعر */}
      <PriceChart property={property} />
    </div>
  );
}

export default PropertyDetails;


