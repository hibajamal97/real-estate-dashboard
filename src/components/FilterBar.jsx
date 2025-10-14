import React from "react";

function FilterBar({ search, setSearch, minBedrooms, setMinBedrooms, sortOrder, setSortOrder }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Search properties..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <select value={minBedrooms} onChange={(e) => setMinBedrooms(Number(e.target.value))}>
        <option value={0}>All Bedrooms</option>
        <option value={1}>1+ Bedrooms</option>
        <option value={2}>2+ Bedrooms</option>
        <option value={3}>3+ Bedrooms</option>
      </select>
      <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
        <option value="asc">Sort by Price: Low → High</option>
        <option value="desc">Sort by Price: High → Low</option>
      </select>
    </div>
  );
}

export default FilterBar;


