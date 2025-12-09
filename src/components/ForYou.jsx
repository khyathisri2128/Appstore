import React from "react";
import { Link } from "react-router-dom";
import StoreData from "../data.json";
import "./ForYou.css";
import HeroCarousel from "./HeroCarousel";

const ForYou = () => {
    const formatPrice = (price) => {
        if (price === "Free" || price === undefined) return "Free";
        if (typeof price === "number") return `$${price}`;
        return price;
    };

    const getDescription = (item) => {
        return item.description || item.About || "";
    };

    const getDownloads = (item) => {
        return item.Downloads || item.Download || "";
    };

    return (
        <div className="foryou-page py-3 py-md-4">
            <div className="container">
                {/* Carousel on top */}
                <HeroCarousel />

                {/* Header */}
                <div className="d-flex justify-content-between align-items-end mb-3 mb-md-4">
                    <div>
                        <h2 className="foryou-title mb-1">For you</h2>
                        <p className="text-muted small mb-0">
                            Recommended games, apps & books based on your interests
                        </p>
                    </div>
                </div>

                {/* Cards Grid */}
                <div className="row g-3 g-md-4">
                    {StoreData.map((item) => (
                        <div
                            className="col-6 col-sm-4 col-md-3 col-lg-3 col-xl-2"
                            key={item.id}
                        >
                            {/* ✅ Card wrapped with Link */}
                            <Link
                                to={`/item/${item.id}`}
                                className="text-decoration-none text-reset"
                            >
                                <div className="card app-card h-100 border-0">
                                    <div className="app-card-img-wrapper">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="card-img-top app-card-img"
                                        />
                                    </div>

                                    <div className="card-body p-2">
                                        {/* Title */}
                                        <h6
                                            className="card-title app-title mb-1"
                                            title={item.title}
                                        >
                                            {item.title}
                                        </h6>

                                        {/* Rating + Downloads */}
                                        <div className="d-flex align-items-center small text-muted mb-1">
                                            <span className="me-1">
                                                {item.rating?.toFixed(1)}
                                            </span>
                                            <span className="me-1">★</span>
                                            {getDownloads(item) && (
                                                <>
                                                    <span className="dot mx-1" />
                                                    <span>{getDownloads(item)}</span>
                                                </>
                                            )}
                                        </div>

                                        {/* Description */}
                                        <p className="app-desc small mb-1">
                                            {getDescription(item)}
                                        </p>

                                        {/* Categories */}
                                        {item.category && (
                                            <div className="d-flex flex-wrap gap-1 mb-1">
                                                {item.category.slice(0, 2).map((cat) => (
                                                    <span
                                                        key={cat}
                                                        className="badge rounded-pill app-badge"
                                                    >
                                                        {cat}
                                                    </span>
                                                ))}
                                            </div>
                                        )}

                                        {/* Price */}
                                        <div className="small text-muted">
                                            {formatPrice(item.price)}
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default ForYou;
