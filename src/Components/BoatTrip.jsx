import React from "react";
import { useNavigate } from "react-router-dom";

export default function BoatTrip() {
  const nav = useNavigate();

  const boatTrips = [
    {
      name: "Papikondalu",
      img: "https://papikondalu.in/assets/img/slide/slide-1.jpg",
      desc: "Godavari River, East Godavari district",
      history:
        "A scenic, adventurous river cruise on the Godavari River that often includes stops at tourist spots. Punnami Godavari Tourism and AP Tourism are common providers, with options for day trips or overnight stays.",
      price: 999,
      discount: "20% OFF",
    },
    {
      name: "Visakhapatnam Coastal Tours",
      img: "https://static.toiimg.com/photo/72275556.cms",
      desc: "Visakhapatnam, Visakhapatnam district",
      history:
        "Offers coastal tours that can include visits to beaches like Bheemili Beach, Thotlakonda, and Kailasagiri Hill Park. Some providers like Cordelia Cruises also operate from here.",
      price: 1299,
      discount: "18% OFF",
    },
    {
      name: "Srisailam Boat Rides",
      img: "https://cms.tgtdc.in/fetch?payload=2b86160c-208a-4ebe-8c89-a11d0671a585.jpg",
      desc: "Srisailam, Kurnool district",
      history:
        "Known for religious and scenic boat rides, which may involve tours to various temples and points of interest around the area.",
      price: 899,
      discount: "15% OFF",
    },
    {
      name: "Dindi Backwater Cruises",
      img: "https://plus.unsplash.com/premium_photo-1697729600773-5b039ef17f3b?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aG91c2Vib2F0fGVufDB8fDB8fHww",
      desc: "Dindi, East Godavari district",
      history:
        "A popular backwater destination in Andhra Pradesh that offers boating and cruise options.",
      price: 799,
      discount: "10% OFF",
    },
  ];

  const s = {
    page: {
      minHeight: "100vh",
      background:
        "url('https://images.unsplash.com/photo-1544551763-46a013bb70d5?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Ym9hdCUyMGJhY2tncm91bmR8ZW58MHx8MHx8fDA%3D') center/cover fixed",
      padding: 20,
      color: "#fff",
      textAlign: "center",
      fontFamily: "Poppins, sans-serif",
      position: "relative",
      overflow: "hidden",
    },
    overlay: {
      position: "absolute",
      inset: 0,
      background: "rgba(0,0,0,0.5)",
      zIndex: 0,
    },
    grid: {
      maxWidth: 1100,
      margin: "20px auto",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
      gap: 20,
      position: "relative",
      zIndex: 2,
    },
    card: {
      background: "rgba(255,255,255,0.1)",
      borderRadius: 20,
      overflow: "hidden",
      boxShadow: "0 20px 50px rgba(0,0,0,0.7)",
      transition: "0.3s",
      cursor: "pointer",
      border: "1px solid rgba(255,255,255,0.2)",
      display: "flex",
      flexDirection: "column",
      minHeight: 380,
    },
    imgWrap: { height: 250, overflow: "hidden" },
    img: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      transition: "0.5s",
    },
    name: {
      margin: "12px 14px 6px",
      fontSize: 20,
      fontWeight: 700,
      color: "#e0f7ff",
    },
    desc: {
      margin: "0 14px 8px",
      fontSize: 14,
      color: "#c7e9ff",
      textAlign: "justify",
    },
    history: {
      margin: "0 14px 8px",
      fontSize: 13,
      color: "#ffe4b5",
      fontStyle: "italic",
      textAlign: "justify",
    },
    // price row + tags
    priceRow: {
      margin: "4px 14px 10px",
      display: "flex",
      gap: 10,
      alignItems: "center",
      flexWrap: "wrap",
    },
    priceTag: {
      padding: "5px 12px",
      backgroundColor: "#fef3c7",
      color: "#92400e",
      borderRadius: 999,
      fontWeight: 800,
      fontSize: 13,
    },
    discountTag: {
      padding: "5px 12px",
      backgroundColor: "#dcfce7",
      color: "#166534",
      borderRadius: 999,
      fontWeight: 800,
      fontSize: 13,
    },
    buttonRow: {
      margin: "0 14px 14px",
      marginTop: "auto",
    },
    back: {
      marginTop: 24,
      padding: "12px 26px",
      borderRadius: 28,
      fontSize: 16,
      border: "none",
      background: "linear-gradient(90deg,#1e3a8a,#3b82f6)",
      color: "#fff",
      cursor: "pointer",
      boxShadow: "0 12px 30px rgba(0,0,0,0.5)",
      position: "relative",
      zIndex: 3,
    },
  };

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(20px); }
          to { opacity:1; transform:translateY(0); }
        }
        .boat-card { animation: fadeUp .8s ease both; }
        .boat-card:hover { transform: translateY(-6px) scale(1.03); box-shadow:0 26px 60px rgba(0,0,0,0.7); }
        .boat-card:hover img { transform: scale(1.08); }

        /* beautiful boat booking button */
        .boat-book-btn {
          width: 100%;
          padding: 11px 16px;
          border-radius: 999px;
          border: none;
          cursor: pointer;
          background: linear-gradient(135deg,#0ea5e9,#38bdf8,#22c55e);
          background-size: 230% 230%;
          color: #ecfeff;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 12px 30px rgba(8,47,73,0.75);
          transition:
            transform .2s ease,
            box-shadow .2s ease,
            background-position .45s ease;
        }
        .boat-book-btn:hover {
          background-position: 100% 0;
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 18px 40px rgba(8,47,73,0.9);
        }
        .boat-book-btn:active {
          transform: translateY(0) scale(.98);
          box-shadow: 0 8px 22px rgba(8,47,73,0.7);
        }
      `}</style>

      <div style={s.page}>
        <div style={s.overlay} />

        <h1
          style={{
            fontSize: 32,
            marginBottom: 6,
            position: "relative",
            zIndex: 2,
          }}
        >
          🚤 Boat Trips of Andhra Pradesh
        </h1>
        <p
          style={{
            maxWidth: 850,
            margin: "0 auto",
            color: "#e8fff3",
            zIndex: 2,
            position: "relative",
          }}
        >
          Explore the serene waterways and coastal adventures of AP — from river
          cruises to backwater explorations.
        </p>

        <div style={s.grid}>
          {boatTrips.map((b, i) => (
            <div
              key={i}
              className="boat-card"
              style={{ ...s.card, animationDelay: `${i * 0.08}s` }}
            >
              <div style={s.imgWrap}>
                <img src={b.img} alt={b.name} style={s.img} />
              </div>

              <h3 style={s.name}>{b.name}</h3>
              <p style={s.desc}>{b.desc}</p>
              <p style={s.history}>{b.history}</p>

              {/* price row */}
              <div style={s.priceRow}>
                <span style={s.priceTag}>Ticket: ₹{b.price}</span>
                <span style={s.discountTag}>{b.discount}</span>
              </div>

              {/* book button */}
              <div style={s.buttonRow}>
                <button
  className="boat-book-btn"
  onClick={() =>
    nav("/ticket", {
      state: {
        attraction: b.name,
        category: "Boat Trip",
        basePrice: b.price,
      },
    })
  }
>
  🌊 Book Boat Trip
</button>
              </div>
            </div>
          ))}
        </div>

        {/* Explore button at bottom */}
        <button style={s.back} onClick={() => nav("/attractions")}>
          Explore More
        </button>
      </div>
    </>
  );
}
