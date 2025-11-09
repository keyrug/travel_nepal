import React, { useState, useEffect, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import API from "../api";
import "../styles/Navbar.css";

const Navbar = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [places, setPlaces] = useState([]);
  const [attractions, setAttractions] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const searchRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [placesRes, attractionsRes] = await Promise.all([
          API.get("/places"),
          API.get("/attractions"),
        ]);
        setPlaces(placesRes.data);
        setAttractions(attractionsRes.data);
      } catch (err) {
        console.error("❌ Error loading search data:", err);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (query.trim() === "") {
      setResults([]);
      return;
    }

    const lower = query.toLowerCase();
    const filtered = [
      ...places
        .filter((p) => p.name.toLowerCase().includes(lower))
        .map((p) => ({ ...p, type: "place" })),
      ...attractions
        .filter((a) => a.name.toLowerCase().includes(lower))
        .map((a) => ({ ...a, type: "attraction" })),
    ];

    setResults(filtered.slice(0, 10));
  }, [query, places, attractions]);

  const handleSelect = (item) => {
    navigate(`/${item.type}/${item._id}`);
    setQuery("");
    setResults([]);
    setMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setResults([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-logo">Travel Nepal</div>

      <div className="navbar-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      <div className={`navbar-menu ${menuOpen ? "open" : ""}`}>
        <div className="navbar-search" ref={searchRef}>
          <input
            type="text"
            className="search-input"
            placeholder="Search places or attractions..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {results.length > 0 && (
            <ul className="search-results">
              {results.map((item) => (
                <li key={item._id} onClick={() => handleSelect(item)}>
                  {item.name} <span className="type-tag">({item.type})</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <ul className="navbar-links">
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
              onClick={() => setMenuOpen(false)}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/places"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
              onClick={() => setMenuOpen(false)}
            >
              Places
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/attractions"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
              onClick={() => setMenuOpen(false)}
            >
              Attractions
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
              onClick={() => setMenuOpen(false)}
            >
              About
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
