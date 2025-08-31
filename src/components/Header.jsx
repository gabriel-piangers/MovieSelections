import { useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/logo.webp";

import "../styles/Header.css";
import {useEffect } from "react";

export function Header() {
  const navigate = useNavigate();
  const location = useLocation()
  const handleSearch = (e) => {
    const formData = new FormData(e.target);
    const payload = Object.fromEntries(formData);
    navigate(`/?search=${payload.search}`);
  };

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const searchQuery = searchParams.get("search") || "";
    document.querySelector('.header-search-input').value = searchQuery;
    
  }, [location])

  return (
    <header className="std-header">
      <img src={logo} alt="logo" className="header-logo" onClick={() => navigate("/")}/>

      <form className="header-search-form" onSubmit={handleSearch}>
        <input
          type="text"
          required
          name="search"
          className="header-search-input button"
        />
        <input
          type="submit"
          value={"Buscar"}
          className="button header-search-submit"
        />
      </form>

      <button className="header-fav" onClick={() => navigate("/favorites")}>
        Meus Favoritos
      </button>
    </header>
  );
}
