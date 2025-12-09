import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
// Navbar
import Navbar from "./components/Navbar.jsx";
import ForYou from "./components/ForYou.jsx";
import Games from "./components/Games.jsx";
import Apps from "./components/Apps.jsx";
import Books from "./components/Books.jsx";
// Categories
import TopSellingCharts from "./components/TopSellingCharts.jsx";
import NewReleases from "./components/NewReleases.jsx";
import TopFree from "./components/TopFree.jsx";
import KidsMore from "./components/KidsMore.jsx";

import ItemDetail from "./components/ItemDetail.jsx"; // detail page

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        {/* Default route */}
        <Route path="/" element={<Navigate to="/foryou" replace />} />

        {/* Main tabs */}
        <Route path="/foryou" element={<ForYou />} />
        <Route path="/games" element={<Games />} />
        <Route path="/apps" element={<Apps />} />
        <Route path="/books" element={<Books />} />

        {/* Categories dropdown routes */}
        <Route
          path="/categories/top-selling"
          element={<TopSellingCharts />}
        />
        <Route
          path="/categories/new-releases"
          element={<NewReleases />}
        />
        <Route path="/categories/top-free" element={<TopFree />} />
        <Route path="/categories/kids-more" element={<KidsMore />} />

        {/* Detail page for clicked card */}
        <Route path="/item/:id" element={<ItemDetail />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/foryou" replace />} />
      </Routes>
    </>
  );
};

export default App;
