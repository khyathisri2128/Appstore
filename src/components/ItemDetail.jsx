import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import StoreData from "../data.json";
import ThemeContext from "../context/ThemeContext.jsx";
import "./ForYou.css"

const ItemDetail = () => {
    const { id } = useParams();
    const { theme } = useContext(ThemeContext);

    const itemId = Number(id);
    const item = StoreData.find((it) => it.id === itemId);

    if (!item) {
        return (
            <div className="detail-page py-4">
                <div className="container">
                    <p>Item not found.</p>
                </div>
            </div>
        );
    }

    const downloads = item.Downloads || item.Download || "";
    const description = item.description || item.About || "";
    const categories = item.category || [];

    const formatPrice = (price) => {
        if (price === "Free" || price === undefined) return "Free";
        if (typeof price === "number") return `$${price}`;
        return price;
    };

    const shortDesc = description.slice(0, 110);
    const longDesc = description.length > 110 ? description : "";

    const cardBgClass = theme === "dark" ? "bg-dark text-light" : "bg-white";

    return (
        <div className="detail-page py-4">
            <div className="container">
                <div
                    className={`card detail-card ${cardBgClass} border-0 shadow-sm p-3 p-md-4`}
                >
                    <div className="row g-3 g-md-4 align-items-start">
                        {/* Left: app image */}
                        <div className="col-12 col-md-4 col-lg-3">
                            <div className="detail-img-wrapper mb-2 mb-md-0">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="detail-img"
                                />
                            </div>
                        </div>

                        {/* Right: info */}
                        <div className="col-12 col-md-8 col-lg-9">
                            <h1 className="detail-title mb-2">{item.title}</h1>

                            <div className="detail-meta mb-3">
                                <div className="d-flex flex-wrap align-items-center gap-2 small text-muted">
                                    <span className="fw-semibold">
                                        {item.rating?.toFixed(1)} ★
                                    </span>
                                    <span>•</span>
                                    <span>{downloads || "New"}</span>
                                    {categories.length > 0 && (
                                        <>
                                            <span>•</span>
                                            <span>{categories.join(" • ")}</span>
                                        </>
                                    )}
                                </div>
                            </div>

                            <div className="mb-3">
                                <div className="detail-short-desc mb-1">{shortDesc}</div>
                                {longDesc && (
                                    <div className="detail-long-desc text-muted">
                                        {longDesc}
                                    </div>
                                )}
                            </div>

                            <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
                                <button className="btn btn-success px-4">Install</button>
                                <span className="small text-muted">
                                    In-app purchases • {formatPrice(item.price)}
                                </span>
                            </div>

                            <div className="row g-3">
                                <div className="col-4 col-sm-3">
                                    <div className="small text-muted">Rating</div>
                                    <div className="fw-semibold">
                                        {item.rating?.toFixed(1)} ★
                                    </div>
                                </div>
                                <div className="col-4 col-sm-3">
                                    <div className="small text-muted">Downloads</div>
                                    <div className="fw-semibold">{downloads || "—"}</div>
                                </div>
                                <div className="col-4 col-sm-3">
                                    <div className="small text-muted">Category</div>
                                    <div className="fw-semibold">
                                        {categories[0] || "—"}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ItemDetail;
