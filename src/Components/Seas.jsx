import React from "react";
import { useNavigate } from "react-router-dom";

export default function Seas() {
  const nav = useNavigate();

  const seas = [
    {
      name: "Antarvedi",
      img: "https://blog-content.ixigo.com/wp-content/uploads/2013/07/1002749_179277248914579_2093729285_n.jpg",
      desc: "River–sea meeting point, lighthouse & sunrise views.",
      history:
        "Antarvedi’s name means 'between the vedis' (altars). The Sri Lakshmi Narasimha Swamy temple here is ancient and local legends tie the place to sacrificial rites performed by sages; the site has long been a pilgrimage and river-port landmark.",
      price: 699,
      discount: "20% OFF"
    },
    {
      name: "Odalarevu",
      img: "https://beaches-searcher.com/images/beaches/356401333/IN401333.jpg",
      desc: "Quiet fishing village with calm golden shores.",
      history:
        "Odalarevu is known for its vibrant fishing communities and traditional boats. Historically a small coastal trade hub, it retains rich local maritime culture and seasonal festivals.",
      price: 599,
      discount: "18% OFF"
    },
    {
      name: "Perupalem",
      img: "https://hblimg.mmtcdn.com/content/hubble/img/ttd_img/mmt/activities/m_Bhimavaram_Perupalem_Beach_3_l_600_800.jpg",
      desc: "Shallow waters and long open beaches for families.",
      history:
        "Perupalem grew around coastal trade routes; its long, shallow beaches were once useful for small-scale landing and trade. Today it’s a gentle family beach with traces of old mercantile activity.",
      price: 549,
      discount: "15% OFF"
    },
    {
      name: "Kesanapalli",
      img: "https://www.mappls.com/place/D4E96U_1686468748584_1.png",
      desc: "A peaceful coastal hamlet beside mangroves.",
      history:
        "Kesanapalli sits near mangrove patches and has a history tied to traditional fishing and salt-making. The local ecology shaped livelihoods and sustained small village communities for generations.",
      price: 499,
      discount: "10% OFF"
    },
  ];

  const s = {
    page: {
      minHeight: "100vh",
      background:
        "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=3840&q=80') center/cover fixed",
      padding: 24,
      color: "#fff",
      textAlign: "center",
      fontFamily: "Poppins, sans-serif",
      position: "relative",
      overflow: "hidden",
      animation: "pageFade .8s ease",
    },
    overlay: {
      position: "absolute",
      inset: 0,
      background: "rgba(0,20,30,0.6)",
      zIndex: 0,
    },
    grid: {
      maxWidth: 1100,
      margin: "20px auto",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
      gap: 20,
      position: "relative",
      zIndex: 3,
    },
    card: {
      background: "rgba(255,255,255,0.08)",
      borderRadius: 16,
      overflow: "hidden",
      boxShadow: "0 10px 28px rgba(0,0,0,0.5)",
      cursor: "pointer",
      transformStyle: "preserve-3d",
      transition: "transform .18s ease, box-shadow .18s ease",
      paddingBottom: 16,
      minHeight: 430,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
    },
    imgWrap: { overflow: "hidden", height: 230 },
    img: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
      transition: "transform .6s ease",
    },
    name: { margin: "14px 14px 8px", fontSize: 20, fontWeight: 700 },
    desc: { margin: "0 14px 10px", fontSize: 14, textAlign: "justify", color: "#dffbf9" },
    history: {
      margin: "0 14px 10px",
      fontSize: 13,
      textAlign: "justify",
      color: "#ffe29b",
      fontStyle: "italic",
    },

    /* added price section */
    priceRow: {
      margin: "8px 14px 12px",
      display: "flex",
      gap: 10,
      alignItems: "center",
    },
    priceTag: {
      padding: "6px 12px",
      backgroundColor: "#fef3c7",
      color: "#92400e",
      borderRadius: 999,
      fontWeight: 700,
      fontSize: 13,
    },
    discountTag: {
      padding: "6px 12px",
      backgroundColor: "#dcfce7",
      color: "#166534",
      borderRadius: 999,
      fontWeight: 700,
      fontSize: 13,
    },

    buttonRow: { margin: "0 14px 12px", marginTop: "auto" },

    back: {
      marginTop: 20,
      padding: "10px 16px",
      borderRadius: 10,
      background: "rgba(0,80,120,0.9)",
      border: "none",
      color: "#fff",
      cursor: "pointer",
      fontSize: 15,
      position: "relative",
      zIndex: 3,
    },
  };

  return (
    <>
      {/* animations + book button css */}
      <style>{`
        @keyframes pageFade { 
          from{opacity:0;transform:translateY(18px)} 
          to{opacity:1;transform:none} 
        }

        /* wave band */
        .wave-band {
          position:absolute; left:-10%; right:-10%; bottom:-6vh; height:22vh;
          background:
            radial-gradient(circle at 15% 40%, rgba(255,255,255,0.08), transparent 50%),
            linear-gradient(90deg, rgba(255,255,255,0.08), transparent);
          opacity:0.25; filter:blur(6px); animation: waveMove 10s linear infinite; z-index:2;
        }
        @keyframes waveMove { 0%{transform:translateX(-8%)}100%{transform:translateX(8%)} }

        /* bubbles */
        .bubble{ 
          position:absolute; bottom:-40px; 
          border-radius:999px; 
          background:rgba(255,255,255,0.18); 
          box-shadow:0 4px 10px rgba(0,0,0,0.3); 
          animation: bubbleUp linear infinite; 
          z-index:2; 
        }
        @keyframes bubbleUp { 
          0%{transform:translateY(0) scale(.9);opacity:0} 
          10%{opacity:1} 
          100%{transform:translateY(-110vh) scale(1.1);opacity:0} 
        }

        /* card entry + hover */
        @keyframes cardIn { 
          from{opacity:0;transform:translateY(24px) scale(.98)} 
          to{opacity:1;transform:none} 
        }
        .sea-card{ animation: cardIn .72s ease both; position:relative; }
        .sea-card:hover{ 
          box-shadow:0 20px 50px rgba(0,0,0,0.65), 0 0 12px rgba(56,189,248,0.5); 
          transform:translateY(-6px) scale(1.02); 
        }
        .sea-card:hover img{ transform:scale(1.06); }

        /* BEAUTIFUL BOOK BUTTON */
        .book-btn {
          width: 100%;
          padding: 12px 18px;
          border-radius: 999px;
          border: none;
          cursor: pointer;
          background: linear-gradient(120deg,#3b82f6,#06b6d4,#10b981);
          background-size: 230% 230%;
          color: #fff;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 0.06em;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 10px 26px rgba(3,105,161,0.55);
          transition:
            transform .2s ease,
            box-shadow .2s ease,
            background-position .45s ease;
        }

        .book-btn:hover {
          background-position: 100% 0;
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 16px 36px rgba(6,182,212,0.7);
        }

        .book-btn:active {
          transform: translateY(0) scale(.98);
          box-shadow: 0 8px 20px rgba(6,182,212,0.5);
        }
      `}</style>

      <div style={s.page}>
        <div style={s.overlay} />

        {/* waves + bubbles */}
        <div className="wave-band" />
        <div className="bubble" style={{ left: "12%", width: 14, height: 14, animationDuration: "18s" }} />
        <div className="bubble" style={{ left: "34%", width: 18, height: 18, animationDuration: "22s" }} />
        <div className="bubble" style={{ left: "62%", width: 12, height: 12, animationDuration: "20s" }} />
        <div className="bubble" style={{ left: "82%", width: 16, height: 16, animationDuration: "24s" }} />

        <h1 style={{ fontSize: 32, marginBottom: 8, position: "relative", zIndex: 3 }}>
          🌊 Seas of Konaseema
        </h1>

        <p style={{ maxWidth: 800, margin: "0 auto 20px", color: "#dffbf9", position: "relative", zIndex: 3 }}>
          Antarvedi, Odalarevu, Perupalem and Kesanapalli — peaceful sea escapes of Konaseema.
        </p>

        <div style={s.grid}>
          {seas.map((spot, i) => (
            <div
              key={spot.name}
              className="sea-card"
              style={{ ...s.card, animationDelay: `${i * 0.08}s` }}
            >
              <div style={s.imgWrap}>
                <img src={spot.img} alt={spot.name} style={s.img} />
              </div>

              <h3 style={s.name}>{spot.name}</h3>
              <p style={s.desc}>{spot.desc}</p>

              {spot.history && <p style={s.history}>{spot.history}</p>}

              {/* ticket price section */}
              <div style={s.priceRow}>
                <span style={s.priceTag}>Ticket: ₹{spot.price}</span>
                <span style={s.discountTag}>{spot.discount}</span>
              </div>

              {/* book button */}
              <div style={s.buttonRow}>
                <button
  className="book-btn"
  onClick={() =>
    nav("/ticket", {
      state: {
        attraction: spot.name,
        category: "Sea Trip",
        basePrice: spot.price,
      },
    })
  }
>
  <span className="icon">🌅</span>
  <span>Book Sea Trip</span>
</button>

              </div>
            </div>
          ))}
        </div>

        <button style={s.back} onClick={() => nav("/attractions")}>
          ← Back to Explore
        </button>
      </div>
    </>
  );
}
