import React from "react";
import { NavLink } from "react-router-dom";
import ROUTES from "../../../app/routes";
import "./Header.css";
import logo from "../../../assets/hacker-news-logo.png";

const Header = () => {
  return (
    <>
      <div className="search-section">
        <div className="logo-section">
          <img src={logo} alt="Hacker News" className="logo"/>
          <p>Hacker News</p>
        </div>
        <div className="search-bar">
          <input placeholder="Search Stories" />
          <button>Search</button>
        </div>
        <div className="icon-section">
          <p>notifications</p>
          <p>post</p>
          <p>account</p>
        </div>
      </div>
      <div className="nav-section">
        <nav>
          <ul className="nav-tab">
            <li>
              <NavLink to={ROUTES.topStoriesRoute()}>Top Stories</NavLink>
            </li>
            <li>
              <NavLink to={ROUTES.bestStoriesRoute()}>Best Stories</NavLink>
            </li>
            <li>
              <NavLink to={ROUTES.newStoriesRoute()}>New Stories</NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
};

export default Header;
