// src/Components/Temples.jsx
import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Temples.jsx — Pancharamas page
 * Inline styles only. Replace image URLs in the `temples` array with your own local imports or hosted images.
 */

export default function Temples() {
  const sliderRef = useRef(null);
  const navigate = useNavigate();

  const temples = [
    {
      id: "amararama",
      name: "Amararama (Amaravathi)",
      place: "Amaravathi, Palnadu district",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKc2veSq4sSidjG7e4NwaYwTMomrGMyIsL0w&s",
      desc:
        "Amareswara Swamy temple — historic Pancharama shrine on the banks of the Krishna river.",
      price: "₹250 / person",
      discount: "15% OFF",
    },
    {
      id: "draksharama",
      name: "Draksharamam (Draksharama)",
      place: "Draksharamam, Konaseema district",
      img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/c4/d8/aa/draksharama-temple-outside.jpg?w=600&h=600&s=1",
      desc:
        "Bhimeswara temple at Draksharamam — large temple complex with rich inscriptions.",
      price: "₹300 / person",
      discount: "20% OFF",
    },
    {
      id: "somarama",
      name: "Somarama (Bhimavaram)",
      place: "Bhimavaram, West Godavari district",
      img: "https://templeyatri.in/wp-content/uploads/2024/07/38809850582_f1515ea3c9_b.jpg",
      desc:
        "Someswara Swamy temple — famous Chandra Kundam and traditional festivals.",
      price: "₹200 / person",
      discount: "10% OFF",
    },
    {
      id: "ksheerarama",
      name: "Ksheerarama (Palakollu)",
      place: "Palakollu, West Godavari district",
      img: "https://media-cdn.tripadvisor.com/media/photo-m/1280/1c/e7/89/1a/the-small-but-clean-tower.jpg",
      desc: "Ksheera Ramalingeswara temple — known locally as Ksheerarama.",
      price: "₹220 / person",
      discount: "12% OFF",
    },
    {
      id: "kumararama",
      name: "Kumararama (Samalkota)",
      place: "Samalkota, Kakinada district",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Kumararama%2C_Samarlakota.jpg/1200px-Kumararama%2C_Samarlakota.jpg",
      desc: "Kumara Bhimeswara Swamy temple — one of the five Pancharama kshetras.",
      price: "₹250 / person",
      discount: "15% OFF",
    },
  ];

  // Helper: extract numeric rupee amount (e.g. "₹250 / person" -> 250)
  const parsePrice = (priceStr) => {
    if (!priceStr) return 0;
    const m = priceStr.toString().match(/[\d,]+/);
    if (!m) return 0;
    return parseInt(m[0].replace(/,/g, ""), 10);
  };

  // ---- inline styles ----
  const page = {
    fontFamily: "Inter, system-ui, -apple-system, sans-serif",
    color: "#042023",
    padding: 20,
    minHeight: "100vh",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1603766806347-54cdf3745953?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dGVtcGxlfGVufDB8fDB8fHww')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
  };

  const hero = {
    textAlign: "center",
    marginBottom: 40,
    padding: "40px 20px",
    background:
      "linear-gradient(135deg, rgba(255,255,255,0.8), rgba(255,255,255,0.4))",
    borderRadius: 20,
    boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
  };
  const heroTitle = {
    fontSize: 48,
    fontWeight: 900,
    background:
      "linear-gradient(90deg, #050215ff, #887bfeff, #4ae41bff, #3b82f6)",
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

  const overlay = {
    background: "rgba(255, 255, 255, 0.1)",
    minHeight: "100vh",
    padding: 20,
  };

  const header = { maxWidth: 1100, margin: "0 auto 18px", textAlign: "center" };
  const title = {
    fontSize: 32,
    fontWeight: 900,
    background:
      "linear-gradient(90deg, #ff7e5f, #feb47b, #06b6d4, #3b82f6)",
    WebkitBackgroundClip: "text",
    color: "transparent",
    textShadow: "0 2px 4px rgba(0,0,0,0.1)",
  };
  const subtitle = {
    color: "#475569",
    opacity: 0.9,
    fontSize: 16,
    fontWeight: 600,
  };

  const sliderWrap = {
    maxWidth: 1100,
    margin: "18px auto",
    position: "relative",
  };
  const track = {
    display: "flex",
    gap: 12,
    overflowX: "auto",
    scrollSnapType: "x mandatory",
    padding: "12px 6px",
  };
  const slide = {
    flex: "0 0 100%",
    scrollSnapAlign: "center",
    borderRadius: 12,
    overflow: "hidden",
    position: "relative",
    boxShadow: "0 6px 24px rgba(2,6,23,0.08)",
    background: "#fff",
  };
  const slideImg = {
    width: "100%",
    height: 600,
    objectFit: "cover",
    display: "block",
  };
  const slideCaption = {
    position: "absolute",
    left: 15,
    bottom: 18,
    background: "rgba(3,7,18,0.75)",
    color: "#fff",
    padding: "10px 14px",
    borderRadius: 10,
    maxWidth: "70%",
  };

  const navBtn = (side) => ({
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    [side]: 10,
    width: 44,
    height: 44,
    borderRadius: 999,
    border: "1px solid rgba(2,6,23,0.08)",
    background: "#ffffffcc",
    display: "grid",
    placeItems: "center",
    cursor: "pointer",
  });

  const grid = {
    maxWidth: 1100,
    margin: "28px auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px,1fr))",
    gap: 18,
  };
  const card = {
    background: "#bebabaff",
    borderRadius: 12,
    padding: 14,
    boxShadow: "0 4px 18px rgba(2, 6, 23, 0.65)",
    display: "flex",
    flexDirection: "column",
    gap: 8,
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  };
  const cardImg = {
    width: "100%",
    height: 350,
    objectFit: "cover",
    borderRadius: 5,
  };
  const cardTitle = { fontSize: 16, fontWeight: 700 };
  const cardPlace = { fontSize: 13, color: "#334155" };
  const cardDesc = {
    fontSize: 13,
    color: "#475569",
    marginTop: 6,
    flexGrow: 1,
  };

  // price row like Hills/Waterfalls style
  const priceRow = {
    marginTop: 6,
    display: "flex",
    gap: 10,
    alignItems: "center",
    flexWrap: "wrap",
  };
  const priceTag = {
    padding: "5px 12px",
    backgroundColor: "#fef3c7",
    color: "#92400e",
    borderRadius: 999,
    fontWeight: 800,
    fontSize: 13,
  };
  const discountTag = {
    padding: "5px 12px",
    backgroundColor: "#fef9c3",
    color: "#854d0e",
    borderRadius: 999,
    fontWeight: 800,
    fontSize: 13,
  };

  const cardActions = {
    display: "flex",
    gap: 8,
    marginTop: 10,
    flexWrap: "wrap",
  };
  const btn = {
    padding: "8px 10px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    background: "#06b6d4",
    color: "#042023",
    fontWeight: 700,
    fontSize: 13,
  };

  const bottomBtn = {
    padding: "12px 20px",
    borderRadius: 10,
    border: "none",
    fontWeight: 700,
    background: "linear-gradient(90deg, #06b6d4, #3b82f6)",
    color: "#fff",
    cursor: "pointer",
    boxShadow: "0 4px 16px rgba(59,130,246,0.35)",
  };

  const scrollBy = (dir = 1) => {
    const el = sliderRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div style={page}>
      {/* temple book button style */}
      <style>{`
        .temple-book-btn {
          padding: 9px 14px;
          border-radius: 999px;
          border: none;
          cursor: pointer;
          background: linear-gradient(135deg,#f59e0b,#eab308,#a855f7,#7c3aed);
          background-size: 230% 230%;
          color: #fdf4ff;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          box-shadow: 0 10px 26px rgba(88,28,135,0.55);
          transition:
            transform .2s ease,
            box-shadow .2s ease,
            background-position .45s ease;
        }
        .temple-book-btn:hover {
          background-position: 100% 0;
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 16px 36px rgba(88,28,135,0.75);
        }
        .temple-book-btn:active {
          transform: translateY(0) scale(.98);
          box-shadow: 0 8px 24px rgba(88,28,135,0.65);
        }
      `}</style>

      <div style={hero}>
        <div style={heroTitle}>Explore Pancharama Kshetras</div>
        <div style={heroSubtitle}>
          Discover the sacred temples of Andhra Pradesh
        </div>
        <header style={header}>
          <p style={subtitle}>
            A quick gallery and info page for the five Pancharama temples of
            Andhra Pradesh.
          </p>
        </header>
      </div>

      {/* soft overlay to keep readability over background */}
      <div style={overlay}>
        {/* Slider */}
        <section style={sliderWrap}>
          <div ref={sliderRef} style={track} className="pancha-track">
            {temples.map((t) => (
              <article key={t.id} style={slide} aria-label={t.name}>
                <img src={t.img} alt={t.name} style={slideImg} />
                <div style={slideCaption}>
                  <div style={{ fontWeight: 800 }}>{t.name}</div>
                  <div style={{ fontSize: 13, opacity: 0.95 }}>{t.place}</div>
                </div>
              </article>
            ))}
          </div>

          <button
            onClick={() => scrollBy(-1)}
            aria-label="Previous"
            style={navBtn("left")}
          >
            ‹
          </button>
          <button
            onClick={() => scrollBy(1)}
            aria-label="Next"
            style={navBtn("right")}
          >
            ›
          </button>

          {/* hide track scrollbar for WebKit */}
          <style>{`.pancha-track::-webkit-scrollbar{display:none}`}</style>
        </section>

        {/* Info cards */}
        <section style={grid}>
          {temples.map((t) => (
            <article
              key={t.id}
              style={card}
              onMouseEnter={(e) =>
                Object.assign(e.currentTarget.style, {
                  transform: "scale(1.05) translateY(-8px)",
                  boxShadow: "0 12px 40px rgba(2,6,23,0.15)",
                })
              }
              onMouseLeave={(e) =>
                Object.assign(e.currentTarget.style, {
                  transform: "none",
                  boxShadow: card.boxShadow,
                })
              }
            >
              <img src={t.img} alt={t.name} style={cardImg} />
              <div style={cardTitle}>{t.name}</div>
              <div style={cardPlace}>{t.place}</div>
              <div style={cardDesc}>{t.desc}</div>

              {/* price + discount */}
              <div style={priceRow}>
                <span style={priceTag}>{t.price}</span>
                <span style={discountTag}>{t.discount}</span>
              </div>

              {/* actions */}
              <div style={cardActions}>
                <button
                  className="temple-book-btn"
                  onClick={() =>
                    navigate("/ticket", {
                      state: {
                        attraction: t.name,
                        category: "Temple Darshan",
                        basePrice: parsePrice(t.price) || 0,
                      },
                    })
                  }
                >
                  🙏 Book Darshan
                </button>

                <button
                  style={btn}
                  onClick={() =>
                    window.open(
                      `https://www.google.com/search?q=${encodeURIComponent(
                        t.name + " " + t.place
                      )}`,
                      "_blank"
                    )
                  }
                >
                  More
                </button>
                <button
                  style={{ ...btn, background: "#e6f6f7" }}
                  onClick={() =>
                    window.open(
                      `https://www.google.com/maps/search/${encodeURIComponent(
                        t.name + " " + t.place
                      )}`,
                      "_blank"
                    )
                  }
                >
                  Map
                </button>
              </div>
            </article>
          ))}
        </section>

        {/* bottom gradient "Back to Explore" button */}
        <div style={{ textAlign: "center", marginTop: 20 }}>
          <button onClick={() => window.history.back()} style={bottomBtn}>
            ← Back to Explore
          </button>
        </div>
      </div>
    </div>
  );
}
