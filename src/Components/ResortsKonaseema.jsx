// src/Components/ResortsKonaseema.jsx
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

/**
 * ResortsKonaseema.jsx
 * - Glassmorphism Resorts page with price, rating, and Bottom "Back to Explore" button
 * - Inline styles + small internal <style> for fancy button
 */

export default function ResortsKonaseema() {
  const navigate = useNavigate();
  const [filterPool, setFilterPool] = useState(false);
  const [filterRestaurant, setFilterRestaurant] = useState(false);
  const [query, setQuery] = useState("");

  // ---------- Seed data (added discounts) ----------
  const resorts = useMemo(
    () => [
      {
        id: "sterling-palavelli",
        name: "Sterling Palavelli Godavari",
        place: "Yelamanchili / Dindi, Konaseema",
        img:
          "https://www.sterlingholidays.com/resorts/galleryslider/dindi-godavari/dec-2024/sterling-godavari-gallery-image-1.jpg",
        desc: "Resort set in coconut groves beside the Godavari — pool, restaurant, spa and boating.",
        hasPool: true,
        hasRestaurant: true,
        price: "₹6,500 / night",
        rating: 4.6,
        discount: "25% OFF",
        mapsQuery: "Sterling Palavelli Godavari Dindi",
      },
      {
        id: "rvr-sarovar",
        name: "RVR Sarovar Portico (Dindi)",
        place: "Dindi Village, Konaseema",
        img: "https://pbs.twimg.com/media/FHwElVnUcAAIT1w.jpg",
        desc: "Popular choice in Dindi — outdoor pool, river views and family rooms.",
        hasPool: true,
        hasRestaurant: true,
        price: "₹5,200 / night",
        rating: 4.3,
        discount: "20% OFF",
        mapsQuery: "RVR Sarovar Portico Dindi",
      },
      {
        id: "konaseema-brundhavanam",
        name: "Konaseema Brundhavanam Resorts",
        place: "Amalapuram / Konaseema",
        img: "https://r1imghtlak.mmtcdn.com/fe9e26bb-8e5d-4d5e-b370-b9ece4f01be7.jpg",
        desc: "Local-style resort — villa options, private pool (check availability) and in-house dining.",
        hasPool: true,
        hasRestaurant: true,
        price: "₹4,200 / night",
        rating: 4.0,
        discount: "18% OFF",
        mapsQuery: "Konaseema Brundhavanam Resorts Amalapuram",
      },
      {
        id: "dindi-by-the-godavari",
        name: "Dindi by the Godavari",
        place: "Dindi, Konaseema",
        img:
          "https://imgstaticcontent.lbb.in/lbbnew/wp-content/uploads/2018/04/25100642/dindi6-2.jpg",
        desc: "Smaller, peaceful resort on the backwaters — home-cooked food, boating, calm ambience.",
        hasPool: false,
        hasRestaurant: true,
        price: "₹3,000 / night",
        rating: 4.1,
        discount: "15% OFF",
        mapsQuery: "Dindi by the Godavari resort",
      },
      {
        id: "coconut-country-resort",
        name: "Coconut Country Resort (Dindi)",
        place: "Dindi, Konaseema",
        img:
          "https://cms.aptdc.in/fetch?payload=7b5f98b1-ff73-490e-9cd1-46d5598119a0.jpg",
        desc: "Family-friendly resort with river views and outdoor activities; check for pool availability.",
        hasPool: false,
        hasRestaurant: true,
        price: "₹2,400 / night",
        rating: 3.9,
        discount: "12% OFF",
        mapsQuery: "Coconut Country Resort Dindi",
      },
      {
        id: "haritha-coconut-country",
        name: "Haritha Coconut Country Resort APTDC",
        place: "Kakinada, East Godavari",
        img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0a/e0/f7/17/lotus-pond-at-sterling.jpg?w=1000&h=-1&s=1",
        desc: "APTDC resort in Kakinada offering river views, swimming pool, and traditional Andhra cuisine.",
        hasPool: true,
        hasRestaurant: true,
        price: "₹3,500 / night",
        rating: 4.2,
        discount: "16% OFF",
        mapsQuery: "Haritha Coconut Country Resort Kakinada",
      },
    ],
    []
  );

  // ---------- Filtering logic ----------
  const visible = resorts.filter((r) => {
    if (filterPool && !r.hasPool) return false;
    if (filterRestaurant && !r.hasRestaurant) return false;
    if (
      query &&
      !(`${r.name} ${r.place} ${r.desc}`.toLowerCase().includes(query.toLowerCase()))
    )
      return false;
    return true;
  });

  // ---------- Helpers ----------
  const parsePrice = (priceString) => {
    if (!priceString) return 0;
    const m = priceString.toString().match(/[\d,]+/);
    if (!m) return 0;
    return parseInt(m[0].replace(/,/g, ""), 10);
  };

  const openMaps = (mapsQuery) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const searchNearby = (name) => {
    const url = `https://www.google.com/search?q=${encodeURIComponent(name + " restaurants nearby")}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const renderStars = (rating) => {
    const full = Math.floor(rating);
    const half = rating - full >= 0.5;
    const empty = 5 - full - (half ? 1 : 0);

    const stars = [];
    for (let i = 0; i < full; i++) stars.push("★");
    if (half) stars.push("☆");
    for (let i = 0; i < empty; i++) stars.push("☆");

    return (
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ color: "#f59e0b", fontSize: 16, letterSpacing: 1 }}>{stars.join(" ")}</div>
        <div style={{ fontSize: 13, color: "#334155", fontWeight: 800 }}>{rating.toFixed(1)}</div>
      </div>
    );
  };

  // ---------- Styles ----------
  const pageBg = {
    backgroundImage:
      "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=2000&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    minHeight: "100vh",
    padding: 28,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  };

  const hero = {
    textAlign: "center",
    marginBottom: 40,
    padding: "40px 20px",
    background: "linear-gradient(135deg, rgba(255,255,255,0.8), rgba(255,255,255,0.4))",
    borderRadius: 20,
    boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
  };
  const heroTitle = {
    fontSize: 48,
    fontWeight: 900,
    background: "linear-gradient(90deg, #ff7e5f, #feb47b, #06b6d4, #3b82f6)",
    WebkitBackgroundClip: "text",
    color: "transparent",
    marginBottom: 10,
    textShadow: "0 2px 4px rgba(0,0,0,0.1)",
  };
  const heroSubtitle = {
    fontSize: 18,
    color: "#475569",
    fontWeight: 500,
  };

  const container = {
    width: "100%",
    maxWidth: 1200,
    borderRadius: 20,
    overflow: "hidden",
    boxShadow: "0 20px 60px rgba(2,6,23,0.35)",
    background: "linear-gradient(180deg, rgba(255,255,255,0.01) 0%, rgba(255,255,255,0) 100%)",
    backdropFilter: "blur(8px)",
    WebkitBackdropFilter: "blur(8px)",
  };

  const header = { padding: "20px 28px", display: "flex", alignItems: "center", gap: 12, justifyContent: "space-between", flexWrap: "wrap" };
  const title = {
    fontSize: 32,
    fontWeight: 900,
    background: "linear-gradient(90deg, #ff7e5f, #feb47b, #06b6d4, #3b82f6)",
    WebkitBackgroundClip: "text",
    color: "transparent",
    textShadow: "0 2px 4px rgba(0,0,0,0.1)",
  };
  const subtitle = { color: "#475569", opacity: 0.9, fontSize: 16, fontWeight: 600 };

  const controls = { display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" };
  const input = { padding: "10px 12px", borderRadius: 12, border: "1px solid rgba(15, 23, 42, 0.06)", minWidth: 240, background: "rgba(255, 255, 255, 0.34)" };
  const chip = (active) => ({ padding: "8px 12px", borderRadius: 999, border: active ? "1px solid rgba(59,130,246,0.9)" : "1px solid rgba(2,6,23,0.06)", background: active ? "linear-gradient(90deg,#06b6d4,#3b82f6)" : "rgba(255,255,255,0.6)", color: active ? "#fff" : "#042023", cursor: "pointer", fontWeight: 800 });

  const layout = { display: "grid", gridTemplateColumns: "1fr 380px", gap: 20, padding: "0 28px 28px 28px" };
  const list = { display: "grid", gap: 14, padding: "6px 0" };
  const card = { display: "flex", gap: 14, background: "linear-gradient(180deg, rgba(255,255,255,0.6), rgba(255,255,255,0.54))", padding: 14, borderRadius: 14, boxShadow: "0 12px 30px rgba(2,6,23,0.08)", transition: "transform 0.28s ease, box-shadow 0.28s ease", alignItems: "flex-start" };
  const cardHover = { transform: "scale(1.02) translateY(-6px)", boxShadow: "0 20px 50px rgba(2,6,23,0.14), 0 0 20px rgba(6, 182, 212, 0.3)" };

  const thumb = { width: 180, height: 130, borderRadius: 12, objectFit: "cover", flexShrink: 0, boxShadow: "0 8px 24px rgba(2,6,23,0.12)" };
  const meta = { display: "flex", flexDirection: "column", gap: 8, flex: 1 };
  const placeStyle = { fontSize: 12, color: "#64748b" };
  const descStyle = { color: "#334155", fontSize: 14 };

  const badgesWrap = { display: "flex", gap: 8, alignItems: "center", marginTop: 6, flexWrap: "wrap" };
  const badge = { padding: "6px 10px", borderRadius: 8, fontWeight: 800, fontSize: 13 };

  // price tags + row (like waterfalls/hills style)
  const priceRow = { marginTop: 6, display: "flex", gap: 8, alignItems: "center", justifyContent: "flex-end", flexWrap: "wrap" };
  const priceTag = { padding: "5px 12px", backgroundColor: "#fef3c7", color: "#92400e", borderRadius: 999, fontWeight: 800, fontSize: 13 };
  const discountTag = { padding: "5px 12px", backgroundColor: "#fef9c3", color: "#854d0e", borderRadius: 999, fontWeight: 800, fontSize: 13 };

  const actions = { display: "flex", gap: 10, marginTop: 10, alignItems: "center", flexWrap: "wrap" };
  const primary = { padding: "10px 14px", borderRadius: 10, border: "none", background: "linear-gradient(90deg,#06b6d4,#3b82f6)", color: "#fff", cursor: "pointer", fontWeight: 800, boxShadow: "0 10px 30px rgba(59,130,246,0.18)" };
  const ghost = { padding: "10px 12px", borderRadius: 10, border: "1px solid rgba(2,6,23,0.06)", background: "rgba(255,255,255,0.85)", cursor: "pointer", fontWeight: 800, fontSize: 13 };

  const mapGlass = { background: "linear-gradient(180deg, rgba(255,255,255,0.7), rgba(255,255,255,0.6))", borderRadius: 14, padding: 12, boxShadow: "0 12px 36px rgba(2,6,23,0.09)" };

  const footer = { padding: "18px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 };

  const bottomExploreBtn = { padding: "14px 22px", borderRadius: 14, border: "none", fontWeight: 900, background: "linear-gradient(90deg,#06b6d4,#3b82f6)", color: "#fff", cursor: "pointer", boxShadow: "0 12px 36px rgba(59,130,246,0.22)" };

  // ---------- Map embed ----------
  const mapEmbed = `https://www.google.com/maps?q=Konaseema%20resorts&output=embed`;

  // ---------- Render ----------
  return (
    <>
      {/* luxury style book button */}
      <style>{`
        .resort-book-btn {
          padding: 10px 16px;
          border-radius: 999px;
          border: none;
          cursor: pointer;
          background: linear-gradient(130deg,#facc15,#f97316,#ec4899);
          background-size: 230% 230%;
          color: #fefce8;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 12px 30px rgba(180,83,9,0.6);
          transition:
            transform .2s ease,
            box-shadow .2s ease,
            background-position .45s ease;
        }
        .resort-book-btn:hover {
          background-position: 100% 0;
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 18px 40px rgba(180,83,9,0.8);
        }
        .resort-book-btn:active {
          transform: translateY(0) scale(.98);
          box-shadow: 0 8px 24px rgba(180,83,9,0.65);
        }
      `}</style>

      <div style={pageBg}>
        <div style={hero}>
          <div style={heroTitle}>Explore Konaseema Resorts</div>
          <div style={heroSubtitle}>Discover the best resorts in Dindi and Amalapuram</div>
        </div>
        <div style={container}>
          {/* Header */}
          <div style={header}>
            <div>
              <div style={title}>Konaseema Resorts — Dindi & Amalapuram</div>
              <div style={subtitle}>Curated list of resorts, pools, restaurants and map links.</div>
            </div>

            <div style={controls}>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search resort, place, description..."
                style={input}
              />

              <div onClick={() => setFilterPool((s) => !s)} style={chip(filterPool)}>
                {filterPool ? "Showing: Pool" : "Pool"}
              </div>

              <div onClick={() => setFilterRestaurant((s) => !s)} style={chip(filterRestaurant)}>
                {filterRestaurant ? "Showing: Restaurant" : "Restaurant"}
              </div>
            </div>
          </div>

          {/* Layout */}
          <div style={layout}>
            {/* Left: List */}
            <div>
              <div style={list}>
                {visible.map((r) => (
                  <div
                    key={r.id}
                    style={card}
                    onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHover)}
                    onMouseLeave={(e) => Object.assign(e.currentTarget.style, { transform: "none", boxShadow: card.boxShadow })}
                  >
                    <img src={r.img} alt={r.name} style={thumb} loading="lazy" />

                    <div style={meta}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
                        <div style={{ fontWeight: 900 }}>{r.name}</div>
                        <div style={placeStyle}>{r.place}</div>
                      </div>

                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
                        <div style={{ flex: 1, minWidth: 180 }}>
                          <div style={descStyle}>{r.desc}</div>
                        </div>

                        {/* Price + Stars block */}
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6, minWidth: 160 }}>
                          <div style={priceRow}>
                            <span style={priceTag}>{r.price}</span>
                            <span style={discountTag}>{r.discount}</span>
                          </div>
                          <div>{renderStars(r.rating)}</div>
                        </div>
                      </div>

                      <div style={badgesWrap}>
                        {r.hasPool && <div style={{ ...badge, background: "#e0f7fb", color: "#036b6e" }}>Pool</div>}
                        {r.hasRestaurant && <div style={{ ...badge, background: "#fff4e6", color: "#7a4300" }}>Restaurant</div>}
                        <div style={{ ...badge, background: "#eef2ff", color: "#1e3a8a" }}>Wi-Fi</div>
                      </div>

                      <div style={actions}>
                        {/* Luxury Book button (fixed to use navigate) */}
                        <button
                          className="resort-book-btn"
                          onClick={() =>
                            navigate("/ticket", {
                              state: {
                                attraction: r.name,
                                category: "Resort Stay",
                                basePrice: parsePrice(r.price) || 0,
                              },
                            })
                          }
                        >
                          ✨ Book Resort
                        </button>

                        <button style={ghost} onClick={() => openMaps(r.mapsQuery)}>
                          Open in Maps
                        </button>

                        <button style={ghost} onClick={() => searchNearby(r.name)}>
                          Nearby Restaurants
                        </button>

                        <button
                          style={ghost}
                          onClick={() =>
                            window.open(
                              `https://www.google.com/search?q=${encodeURIComponent(r.name + " swimming pool")}`,
                              "_blank"
                            )
                          }
                        >
                          Pool Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {visible.length === 0 && (
                  <div style={{ padding: 18, textAlign: "center", color: "#94a3b8", background: "rgba(255,255,255,0.6)", borderRadius: 12 }}>
                    No resorts found for your filters.
                  </div>
                )}
              </div>
            </div>

            {/* Right: Map & Quick actions */}
            <aside>
              <div style={mapGlass}>
                <iframe title="Konaseema resorts map" src={mapEmbed} style={{ width: "100%", height: 360, border: 0, borderRadius: 8 }} loading="lazy" />
                <div style={{ paddingTop: 12 }}>
                  <div style={{ fontWeight: 900, marginBottom: 8 }}>Konaseema — Map</div>
                  <div style={{ color: "#64748b", fontSize: 14, marginBottom: 10 }}>
                    Click "Open in Maps" on any resort for place-level view and directions.
                  </div>

                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    <button style={primary} onClick={() => window.open("https://www.google.com/maps?q=Dindi%20resorts", "_blank")}>
                      View Dindi Resorts
                    </button>
                    <button style={ghost} onClick={() => window.open("https://www.google.com/maps?q=Amalapuram%20hotels", "_blank")}>
                      Amalapuram Hotels
                    </button>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 12, color: "#475569", fontSize: 13 }}>
                Tip: Replace placeholder images with your real photos; add ratings & booking links to make it production-ready.
              </div>
            </aside>
          </div>

          {/* Footer */}
          <div style={footer}>
            <div style={{ color: "#475569", fontSize: 13 }}>© {new Date().getFullYear()} Konaseema Explorer — curated resorts list</div>

            <div>
              <button
                style={{
                  padding: "10px 14px",
                  borderRadius: 10,
                  border: "none",
                  background: "linear-gradient(90deg,#06b6d4,#3b82f6)",
                  color: "#fff",
                  fontWeight: 800,
                  cursor: "pointer",
                }}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                ↑ Back to Top
              </button>
            </div>
          </div>

          {/* Bottom: Back to Explore button */}
          <div style={{ display: "flex", justifyContent: "center", padding: 22, background: "linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.06))" }}>
            <button onClick={() => navigate("/attractions")} style={bottomExploreBtn}>
              ← Back to Explore
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
