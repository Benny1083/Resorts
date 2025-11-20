import React from "react";
import { useNavigate } from "react-router-dom";

export default function Rivers() {
  const nav = useNavigate();

  const rivers = [
    {
      name: "Gautami Godavari",
      img: "https://images.unsplash.com/photo-1706631437824-e000e6879353?ixlib=rb-4.1.0&fm=jpg&q=60&w=3000",
      desc: "The lifeline of Konaseema — flowing between lush coconut groves and paddy fields, offering scenic boat rides.",
      history:
        "The Gautami branch of the Godavari has nourished Konaseema for centuries. Called 'Dakshina Ganga' in local lore, it supported trade, agriculture and village life.",
      price: 499,
      discount: "20% OFF"
    },
    {
      name: "Vasishta Godavari",
      img: "https://i.ytimg.com/vi/uMIHh4qXsqQ/maxresdefault.jpg",
      desc: "Known for its calm waters and mangroves, perfect for serene ferry trips and sunrise views.",
      history:
        "The Vasista Godavari refers to one of the main distributaries of the larger Godavari River, which splits at Rajahmundry. Its history is primarily a geographical and cultural one, tied to the larger Godavari river system, which is ancient and has deep roots in Hindu mythology, tradition, and the history of the Andhra Pradesh region.",
      price: 549,
      discount: "18% OFF"
    },
    {
      name: "Vainateya River",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Godavari_river_near_Achanta.jpg/500px-Godavari_river_near_Achanta.jpg",
      desc: "A tranquil tributary weaving through green fields, reflecting the natural peace of Konaseema.",
      history:
        "Vainateya is one of the smaller branches of the Godavari River, formed when the Vasishta Godavari splits into two. It is located in the Godavari delta region, which is known for being a rich agricultural area called Konaseema, situated between the Godavari and the Bay of Bengal.",
      price: 459,
      discount: "15% OFF"
    },
    {
      name: "Nilarevu & Creeks",
      img: "https://media-cdn.tripadvisor.com/media/photo-s/2c/67/82/37/konaseema-nature-pics.jpg",
      desc: "Tiny channels and creeks creating the intricate backwaters — ideal for birdwatching and quiet kayaking.",
      history:
        "Nilarevu is a significant distributary of the Godavari River, forming part of the rich alluvial Konaseema delta region in East Godavari district, Andhra Pradesh. The history of the area is tied to the geological formation of the delta, the development of irrigation, and the broader political and religious history of the Godavari valley.",
      price: 399,
      discount: "12% OFF"
    }
  ];

  const s = {
    page: {
      minHeight: "100vh",
      background: "linear-gradient(135deg,#064e3b,#10b981,#bbf7d0)",
      padding: 28,
      color: "#fff",
      fontFamily: "Poppins, sans-serif",
      textAlign: "center",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
      gap: 18,
      maxWidth: 1100,
      margin: "18px auto 0",
    },
    card: {
      background: "rgba(255,255,255,0.08)",
      borderRadius: 14,
      overflow: "hidden",
      boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
      transformStyle: "preserve-3d",
      paddingBottom: 12,
      position: "relative",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      minHeight: 360
    },
    img: { width: "100%", height: 180, objectFit: "cover", display: "block" },
    title: { margin: "12px 0 6px", fontSize: 20, fontWeight: 700, color: "#fff" },
    desc: {
      margin: "8px 12px 4px",
      fontSize: 14,
      color: "#01150dff",
      textAlign: "justify"
    },
    history: {
      margin: "4px 12px 8px",
      fontSize: 13,
      color: "#1c0541ff",
      textAlign: "justify",
      fontStyle: "italic"
    },
    priceRow: {
      margin: "6px 12px 10px",
      display: "flex",
      justifyContent: "flex-start",
      alignItems: "center",
      gap: 8,
      flexWrap: "wrap"
    },
    priceTag: {
      display: "inline-block",
      padding: "4px 10px",
      borderRadius: 999,
      backgroundColor: "#fef3c7",
      color: "#92400e",
      fontWeight: 700,
      fontSize: 12
    },
    discountTag: {
      display: "inline-block",
      padding: "4px 10px",
      borderRadius: 999,
      backgroundColor: "#dcfce7",
      color: "#166534",
      fontWeight: 700,
      fontSize: 12
    },
    buttonRow: {
      margin: "0 12px 10px",
      marginTop: "auto"
    },
    backBtn: {
      marginTop: 22,
      padding: "10px 16px",
      borderRadius: 999,
      background: "rgba(6,78,59,0.95)",
      color: "#fff",
      border: "none",
      cursor: "pointer",
      boxShadow: "0 8px 18px rgba(0,0,0,0.35)",
    },
  };

  return (
    <>
      <style>{`
        @keyframes popSpin {
          from { opacity: 0; transform: translateY(20px) rotate(-4deg) scale(.98); }
          to { opacity:1; transform: translateY(0) rotate(0) scale(1); }
        }
        .river-card {
          transition: transform .18s ease, box-shadow .18s ease;
          transform-origin: center;
        }
        .river-card:hover {
          box-shadow: 0 18px 40px rgba(0,0,0,0.35);
        }
        .river-card::before {
          content: ""; position: absolute; left:0; right:0; top:0; height:4px;
          background: linear-gradient(90deg,#7cf9c6,#06b6d4); opacity:0; transform: translateY(-4px);
          transition: opacity .25s, transform .25s; border-top-left-radius:14px; border-top-right-radius:14px;
        }
        .river-card:hover::before { opacity:1; transform: translateY(0); }

        /* BEAUTIFUL BOOK BUTTON */
        .book-btn {
          width: 100%;
          padding: 10px 16px;
          border-radius: 999px;
          border: none;
          cursor: pointer;
          background: linear-gradient(120deg,#f97316,#ec4899,#6366f1);
          background-size: 220% 220%;
          color: #fff;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 10px 24px rgba(88,28,135,0.55);
          transition:
            transform .18s ease,
            box-shadow .18s ease,
            background-position .4s ease;
        }
        .book-btn span.icon {
          font-size: 16px;
        }
        .book-btn:hover {
          background-position: 100% 0;
          transform: translateY(-2px) scale(1.01);
          box-shadow: 0 14px 32px rgba(124,58,237,0.65);
        }
        .book-btn:active {
          transform: translateY(0) scale(.99);
          box-shadow: 0 6px 18px rgba(88,28,135,0.5);
        }
      `}</style>

      <div style={s.page}>
        <h1 style={{ margin: 0, fontSize: 32 }}>🌊 Rivers of Konaseema</h1>
        <p style={{ marginTop: 8, color: "#e6fff5", maxWidth: 820, marginInline: "auto" }}>
          The Godavari delta splits into distributaries that shaped Konaseema’s lush landscape.
        </p>

        <div style={s.grid}>
          {rivers.map((r, i) => {
            return (
              <div
                key={r.name}
                className="river-card"
                style={{
                  ...s.card,
                  animation: `popSpin .66s cubic-bezier(.2,.9,.2,1) ${i * 0.08}s both`,
                  perspective: 900,
                }}
                onMouseMove={(e) => {
                  const el = e.currentTarget;
                  const rect = el.getBoundingClientRect();
                  const dx = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
                  const dy = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
                  el.style.transform = `perspective(900px) rotateX(${ -dy * 6 }deg) rotateY(${ dx * 8 }deg) translateZ(6px)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "none";
                }}
              >
                <img src={r.img} alt={r.name} style={s.img} />
                <h3 style={s.title}>{r.name}</h3>
                <p style={s.desc}>{r.desc}</p>

                {r.history && <p style={s.history}>{r.history}</p>}

                {/* price row */}
                <div style={s.priceRow}>
                  <span style={s.priceTag}>Ticket: ₹{r.price}</span>
                  <span style={s.discountTag}>{r.discount}</span>
                </div>

                {/* full-width beautiful button */}
                <div style={s.buttonRow}>
                  <button
  className="book-btn"
  onClick={() =>
    nav("/ticket", {
      state: {
        attraction: r.name,
        category: "River Trip",
        basePrice: r.price,
      },
    })
  }
>
  <span className="icon">🎟️</span>
  <span>Book Tickets</span>
</button>
                </div>
              </div>
            );
          })}
        </div>

        <button style={s.backBtn} onClick={() => nav("/attractions")}>
          ← Back to Explore
        </button>
      </div>
    </>
  );
}
