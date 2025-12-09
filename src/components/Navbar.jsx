import React, { useState, useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import StoreData from "../data.json";
import { ThemeContext } from "../context/ThemeContext.jsx";
import "../Navbar.css";

function Navbar() {
    const { theme, toggleTheme } = useContext(ThemeContext);

    const [searchTerm, setSearchTerm] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);

    const [showNotifications, setShowNotifications] = useState(false);
    const [showProfile, setShowProfile] = useState(false);

    const navigate = useNavigate();

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchTerm(value);

        if (!value.trim()) {
            setSuggestions([]);
            setShowSuggestions(false);
            return;
        }

        const filtered = StoreData
            .filter((item) =>
                item.title.toLowerCase().includes(value.toLowerCase())
            )
            .slice(0, 8);

        setSuggestions(filtered);
        setShowSuggestions(filtered.length > 0);
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (!searchTerm.trim()) return;
        navigate(`/search?query=${encodeURIComponent(searchTerm.trim())}`);
        setShowSuggestions(false);
    };

    const handleSuggestionClick = (title) => {
        setSearchTerm(title);
        navigate(`/search?query=${encodeURIComponent(title)}`);
        setShowSuggestions(false);
    };

    const toggleNotifications = () => {
        setShowNotifications((prev) => !prev);
        setShowProfile(false);
    };

    const toggleProfile = () => {
        setShowProfile((prev) => !prev);
        setShowNotifications(false);
    };

    const navbarThemeClasses =
        theme === "dark"
            ? "navbar-dark bg-dark"
            : "navbar-light bg-light";

    return (
        <nav className={`navbar navbar-expand-lg app-navbar sticky-top ${navbarThemeClasses}`}>
            <div className="container-fluid">
                {/* Brand */}
                <Link className="navbar-brand app-brand" to="/foryou">
                    <span className="brand-icon">▢</span>
                    <span className="brand-text">AppStore</span>
                </Link>

                {/* Toggler (mobile) */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent"
                    aria-controls="navbarSupportedContent"
                    aria-expanded="false"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Collapsible area */}
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    {/* Left nav links */}
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0 app-nav-links">
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/foryou">
                                For you
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/games">
                                Games
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/apps">
                                Apps
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/books">
                                Books
                            </NavLink>
                        </li>

                        {/* Categories dropdown */}
                        <li className="nav-item dropdown">
                            <a
                                className="nav-link dropdown-toggle"
                                href="#"
                                id="categoriesDropdown"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                            >
                                Categories
                            </a>
                            <ul
                                className="dropdown-menu"
                                aria-labelledby="categoriesDropdown"
                            >
                                <li>
                                    <NavLink
                                        className="dropdown-item"
                                        to="/categories/top-selling"
                                    >
                                        Top Selling & Charts
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink
                                        className="dropdown-item"
                                        to="/categories/new-releases"
                                    >
                                        New Releases
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink
                                        className="dropdown-item"
                                        to="/categories/top-free"
                                    >
                                        Top Free
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink
                                        className="dropdown-item"
                                        to="/categories/kids-more"
                                    >
                                        Kids & More
                                    </NavLink>
                                </li>
                            </ul>
                        </li>
                    </ul>

                    {/* Right controls: search + icons */}
                    <div className="d-flex align-items-center gap-3 flex-wrap justify-content-end nav-right">
                        {/* Search */}
                        <form
                            className="d-flex position-relative search-form"
                            onSubmit={handleSearchSubmit}
                        >
                            <div className="input-group">
                                <span className="input-group-text d-none d-sm-flex">
                                    <i className="bi bi-search" />
                                </span>
                                <input
                                    className="form-control app-search-input"
                                    type="search"
                                    placeholder="Search apps, games, books"
                                    aria-label="Search"
                                    value={searchTerm}
                                    onChange={handleSearchChange}
                                    onFocus={() =>
                                        suggestions.length > 0 && setShowSuggestions(true)
                                    }
                                    onBlur={() =>
                                        setTimeout(() => setShowSuggestions(false), 150)
                                    }
                                />
                                <button className="btn btn-success app-search-btn" type="submit">
                                    Search
                                </button>
                            </div>

                            {showSuggestions && suggestions.length > 0 && (
                                <ul className="list-group search-suggestions position-absolute">
                                    {suggestions.map((item) => (
                                        <li
                                            key={item.id}
                                            className="list-group-item list-group-item-action"
                                            onMouseDown={() => handleSuggestionClick(item.title)}
                                        >
                                            {item.title}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </form>

                        {/* Icons + dropdown panels */}
                        <div className="d-flex align-items-center gap-2 nav-icons">
                            {/* Theme toggle */}
                            <button
                                type="button"
                                className="btn btn-sm icon-btn"
                                onClick={toggleTheme}
                                title="Toggle theme"
                            >
                                {theme === "dark" ? (
                                    <i className="bi bi-sun" />
                                ) : (
                                    <i className="bi bi-moon" />
                                )}
                            </button>

                            {/* Notification icon */}
                            <div className="nav-icon-wrapper">
                                <button
                                    type="button"
                                    className="btn btn-sm icon-btn position-relative"
                                    title="Notifications"
                                    onClick={toggleNotifications}
                                >
                                    <i className="bi bi-bell" />
                                    {/* small unread badge */}
                                    <span className="badge rounded-pill notif-badge">3</span>
                                </button>

                                {showNotifications && (
                                    <div className="nav-dropdown notifications-dropdown">
                                        <h6 className="dropdown-title mb-2">Notifications</h6>
                                        <ul className="list-unstyled mb-0 dropdown-list">
                                            <li>
                                                <span className="notif-title">
                                                    New game recommendation
                                                </span>
                                                <span className="notif-text">
                                                    Try "Ludo King" with your friends today.
                                                </span>
                                            </li>
                                            <li>
                                                <span className="notif-title">
                                                    Special offer
                                                </span>
                                                <span className="notif-text">
                                                    Up to 50% off on top paid apps.
                                                </span>
                                            </li>
                                            <li>
                                                <span className="notif-title">
                                                    Reading streak
                                                </span>
                                                <span className="notif-text">
                                                    Continue reading "Atomic Habits" to keep your streak.
                                                </span>
                                            </li>
                                        </ul>
                                    </div>
                                )}
                            </div>

                            {/* Profile icon */}
                            <div className="nav-icon-wrapper">
                                <button
                                    type="button"
                                    className="btn btn-sm icon-btn"
                                    title="Profile"
                                    onClick={toggleProfile}
                                >
                                    <i className="bi bi-person-circle" />
                                </button>

                                {showProfile && (
                                    <div className="nav-dropdown profile-dropdown">
                                        <div className="d-flex align-items-center mb-2">
                                            <div className="profile-avatar">
                                                <span>WP</span>
                                            </div>
                                            <div className="ms-2">
                                                <div className="profile-name">Warrior Princess</div>
                                                <div className="profile-email">Khyathi2128@gamil.com</div>
                                            </div>
                                        </div>
                                        <hr className="dropdown-divider" />
                                        <button className="dropdown-btn w-100 mb-1">
                                            View account
                                        </button>
                                        <button className="dropdown-btn w-100">
                                            Sign out
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
