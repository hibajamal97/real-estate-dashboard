import React, { useState } from "react";
import PropertyCard from "../components/PropertyCard";
import FilterBar from "../components/FilterBar";
import propertiesData from "../data/properties";
import { useNavigate } from "react-router-dom";

function PropertiesList() {
  const [search, setSearch] = useState("");
  const [minBedrooms, setMinBedrooms] = useState(0);
  const [sortOrder, setSortOrder] = useState("asc");
  const navigate = useNavigate();

  // Filter and sort
  const filtered = propertiesData
    .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => p.bedrooms >= minBedrooms)
    .sort((a, b) => (sortOrder === "asc" ? a.price - b.price : b.price - a.price));

  return (
    <div style={{ padding: "20px" }}>
      <h1> Real Estate Listings</h1>
      <FilterBar
        search={search}
        setSearch={setSearch}
        minBedrooms={minBedrooms}
        setMinBedrooms={setMinBedrooms}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />

      {filtered.length === 0 ? (
        <p>No properties found. Try adjusting your filters.</p>
      ) : (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px"
        }}>
          {filtered.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onClick={() => navigate(`/property/${property.id}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default PropertiesList;
