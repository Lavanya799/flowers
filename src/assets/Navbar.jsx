import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./components/Navbar.css";

const flowersList = [
  "Rose",
  "Lily",
  "Tulip",
  "Sunflower",
  "Orchid",
  "Jasmine",
  "Lotus",
  "Marigold",
  "Lavender",
  "Daisy",
  "Hibiscus",
  "Chrysanthemum"
];
const flowerEmojis = ["🌸", "🌼", "🌻", "🌷", "🌹", "🪷", "💮", "🌺"];
const getRandomFlower = () => {
  return flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];
};

const Navbar = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = (e) => {
    e.preventDefault();

    if (!query.trim()) {
      setResults([]);
      return;
    }

    const filteredFlowers = flowersList.filter((flower) =>
      flower.toLowerCase().includes(query.toLowerCase())
    );

    setResults(filteredFlowers);
  };

  return (
    <nav className="navbar navbar-expand-lg fixed-top">
      <div className="container-fluid">

        {/* BRAND */}
        <NavLink className="navbar-brand" to="/">
          <span className="brand-flower">Flower</span>
          <span className="brand-shop">Shop💐</span>
        </NavLink>

        <div className="collapse navbar-collapse show">
          <ul className="navbar-nav me-auto">
            <li className="nav-item"><NavLink className="nav-link" to="/">Home</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/gallery">Gallery</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/about">About</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/contact">Contact</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/login">Login</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/signup">Sign Up</NavLink></li>
          </ul>

          {/* SEARCH */}
          <form className="d-flex position-relative" onSubmit={handleSearch}>
            <input
              className="form-control search-input"
              type="search"
              placeholder="Search flowers..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button className="btn search-btn">Search</button>

            {/* RESULTS */}
          {/* RESULTS */}
{results.length > 0 && (
  <ul className="search-results">
    {results.map((flower, index) => (
      <li key={index}>
        {getRandomFlower()} {flower}
      </li>
    ))}
  </ul>
)}
          </form>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
