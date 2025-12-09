import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import StoreData from "../data.json";
import "../HeroCarousel.css";

const HeroCarousel = () => {
    // pick 3 random items from data.json
    const slides = useMemo(() => {
        const shuffled = [...StoreData].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, 3);
    }, []);

    const getDescription = (item) => item.description || item.About || "";
    const getDownloads = (item) => item.Downloads || item.Download || "";
    const formatPrice = (price) => {
        if (price === "Free" || price === undefined) return "Free";
        if (typeof price === "number") return `$${price}`;
        return price;
    };

    return (
        <div
            id="heroCarousel"
            className="carousel slide hero-carousel mb-3 mb-md-4"
            data-bs-ride="carousel"
            data-bs-interval="9000" // ⏱ auto-slide each 9s
        >
            <div className="carousel-inner">
                {slides.map((item, index) => (
                    <div
                        key={item.id}
                        className={`carousel-item ${index === 0 ? "active" : ""}`}
                    >
                        <Link
                            to={`/item/${item.id}`}
                            className="text-decoration-none text-reset"
                        >
                            <div className="hero-slide">
                                <div
                                    className="hero-slide-bg"
                                    style={{ backgroundImage: `url(${item.image})` }}
                                />
                                <div className="hero-slide-overlay" />

                                <div className="hero-slide-content">
                                    {/* categories chips */}
                                    <div className="hero-badge-row mb-1">
                                        {item.category?.slice(0, 2).map((cat) => (
                                            <span key={cat} className="hero-chip">
                                                {cat}
                                            </span>
                                        ))}
                                    </div>

                                    {/* title */}
                                    <h3 className="hero-title mb-1" title={item.title}>
                                        {item.title}
                                    </h3>

                                    {/* short description (hide on very small screens) */}
                                    <p className="hero-subtitle mb-2 d-none d-sm-block">
                                        {getDescription(item).slice(0, 70)}
                                        {getDescription(item).length > 70 ? "…" : ""}
                                    </p>

                                    {/* meta row */}
                                    <div className="hero-meta d-flex flex-wrap align-items-center gap-2">
                                        {item.rating && (
                                            <span className="hero-meta-pill">
                                                ★ {item.rating.toFixed(1)}
                                            </span>
                                        )}
                                        {getDownloads(item) && (
                                            <span className="hero-meta-pill">
                                                {getDownloads(item)}
                                            </span>
                                        )}
                                        <span className="hero-meta-pill">
                                            {formatPrice(item.price)}
                                        </span>
                                        <button
                                            type="button"
                                            className="btn btn-sm btn-success ms-auto hero-install-btn"
                                        >
                                            Install
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>

            {/* small dots only – no next/prev arrows */}
            <div className="carousel-indicators hero-indicators">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        type="button"
                        data-bs-target="#heroCarousel"
                        data-bs-slide-to={index}
                        className={index === 0 ? "active" : ""}
                        aria-label={`Slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroCarousel;
