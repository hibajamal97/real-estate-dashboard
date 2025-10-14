import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PropertiesList from "./pages/PropertiesList";
import PropertyDetails from "./pages/PropertyDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PropertiesList />} />
        <Route path="/property/:id" element={<PropertyDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
