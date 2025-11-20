import React from "react";
import { useNavigate } from "react-router-dom";

export default function Hills() {
  const nav = useNavigate();

  const hills = [
    {
      name: "Nallamala Hills",
      img: "https://i0.wp.com/www.tusktravel.com/blog/wp-content/uploads/2022/05/Nallamalla-Hills.jpg?fit=1080%2C810&ssl=1",
      desc: "Largest hill range in AP (Eastern Ghats).",
      history: "Ancient tribal lands and wildlife corridor; home to Srisailam temple.",
      price: 799,
      discount: "20% OFF",
    },
    {
      name: "Araku Valley",
      img: "https://media.istockphoto.com/id/1351966272/photo/araku-valley-visakhapatnam-andhra-pradesh.jpg?s=612x612&w=0&k=20&c=MBflBnf3Jx6is9KlT0-fBRqvEPo28SZA7lJ-n5Zfzi4=",
      desc: "Waterfalls, tribes & coffee estates.",
      history: "Known for indigenous tribes and coffee culture.",
      price: 699,
      discount: "18% OFF",
    },
    {
      name: "Lambasingi",
      img: "https://imgstaticcontent.lbb.in/lbbnew/wp-content/uploads/2018/05/04212728/lambasigni3.png",
      desc: "The 'Kashmir of South India'.",
      history: "Hill region famous for cold climate and pepper plantations.",
      price: 849,
      discount: "22% OFF",
    },
    {
      name: "Horsley Hills",
      img: "https://cdn.siasat.com/wp-content/uploads/2024/09/1-Sun-Set-Horsley-Hills-Photo-CopyRight-N.Shiva-Kumar-20240610Hills-scaled.jpg",
      desc: "Cool climate & viewpoints.",
      history: "Named after W.D. Horsley; used as colonial retreat.",
      price: 649,
      discount: "15% OFF",
    },
    {
      name: "Tirumala Hills",
      img: "https://quirkywanderer.com/wp-content/uploads/2016/09/image17.jpeg",
      desc: "Venkateswara Temple hills.",
      history: "Part of Seshachalam range; sacred for centuries.",
      price: 599,
      discount: "10% OFF",
    },
    {
      name: "Arma Konda",
      img: "https://peakvisor.com/photo/SD/arma-konda-1.jpg",
      desc: "Highest peak in AP (1680m).",
      history: "Remote Eastern Ghats peak visited by trekkers.",
      price: 899,
      discount: "18% OFF",
    },
    {
      name: "Papikondalu",
      img: "https://telanganaboattourism.com/assets/images/papikondalu-900x500.jpg",
      desc: "Boat-shaped hills.",
      history: "Famous for river cruises and scenic Godavari views.",
      price: 749,
      discount: "20% OFF",
    },
    {
      name: "Maredumilli",
      img: "https://images.pexels.com/photos/33347823/pexels-photo-33347823.jpeg",
      desc: "Forest & waterfalls.",
      history: "Eco-tourism spot developed by forest dept.",
      price: 559,
      discount: "12% OFF",
    },
    {
      name: "Nagari Hills",
      img: "https://mindtrip.ai/attractions/980e/1cf5/2cfe/8d03/d0b9/864c/cda3/4024",
      desc: "Rocky trekking hills.",
      history: "Famous for Nagari Nose viewpoint.",
      price: 629,
      discount: "15% OFF",
    },
  ];

  const s = {
    page: {
      minHeight: "100vh",
      background:
        "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1920&q=80') center/cover fixed",
      padding: 20,
      color: "#fff",
      textAlign: "center",
      fontFamily: "Poppins, sans-serif",
      position: "relative",
      overflow: "hidden",
    },
    overlay: { position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 0 },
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
      background: "rgba(255,255,255,0.06)",
      borderRadius: 16,
      overflow: "hidden",
      boxShadow: "0 18px 40px rgba(0,0,0,0.6)",
      transition: "0.3s",
      cursor: "pointer",
      display: "flex",
      flexDirection: "column",
      minHeight: 380,
    },
    imgWrap: { height: 230, overflow: "hidden" },
    img: { width: "100%", height: "100%", objectFit: "cover", transition: "0.5s" },
    name: { margin: "12px 14px 6px", fontSize: 20, fontWeight: 700 },
    desc: { margin: "0 14px 8px", fontSize: 14, color: "#dffbf0", textAlign: "justify" },
    history: {
      margin: "0 14px 10px",
      fontSize: 13,
      color: "#ffdca3",
      fontStyle: "italic",
      textAlign: "justify",
    },

    // price row + tags
    priceRow: {
      margin: "6px 14px 10px",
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
      fontWeight: 700,
      fontSize: 13,
    },
    discountTag: {
      padding: "5px 12px",
      backgroundColor: "#dcfce7",
      color: "#166534",
      borderRadius: 999,
      fontWeight: 700,
      fontSize: 13,
    },

    buttonRow: { margin: "0 14px 12px", marginTop: "auto" },

    back: {
      marginTop: 24,
      padding: "12px 26px",
      borderRadius: 28,
      fontSize: 16,
      border: "none",
      background: "linear-gradient(90deg,#0d684a,#2ec4b6)",
      color: "#fff",
      cursor: "pointer",
      boxShadow: "0 12px 30px rgba(0,0,0,0.45)",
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
        .hill-card { animation: fadeUp .8s ease both; }
        .hill-card:hover { 
          transform: translateY(-6px) scale(1.03); 
          box-shadow:0 26px 60px rgba(0,0,0,0.7); 
        }
        .hill-card:hover img { transform: scale(1.08); }

        /* BEAUTIFUL HILL BUTTON (different style & colors than Seas) */
        .hill-book-btn {
          width: 100%;
          padding: 11px 18px;
          border-radius: 999px;
          border: none;
          cursor: pointer;
          background: linear-gradient(120deg,#15803d,#16a34a,#22c55e,#a3e635);
          background-size: 240% 240%;
          color: #f0fdf4;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 10px 26px rgba(22,163,74,0.55);
          transition:
            transform .2s ease,
            box-shadow .2s ease,
            background-position .45s ease;
        }

        .hill-book-btn:hover {
          background-position: 100% 0;
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 16px 38px rgba(21,128,61,0.75);
        }

        .hill-book-btn:active {
          transform: translateY(0) scale(.98);
          box-shadow: 0 8px 20px rgba(21,128,61,0.6);
        }
      `}</style>

      <div style={s.page}>
        <div style={s.overlay} />

        <h1 style={{ fontSize: 32, marginBottom: 6, position: "relative", zIndex: 2 }}>
          🏞️ Hills of Andhra Pradesh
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
          Discover the breathtaking hill regions of AP — rich history, cool weather and scenic landscapes.
        </p>

        <div style={s.grid}>
          {hills.map((h, i) => (
            <div
              key={i}
              className="hill-card"
              style={{ ...s.card, animationDelay: `${i * 0.08}s` }}
            >
              <div style={s.imgWrap}>
                <img src={h.img} alt={h.name} style={s.img} />
              </div>

              <h3 style={s.name}>{h.name}</h3>
              <p style={s.desc}>{h.desc}</p>
              <p style={s.history}>{h.history}</p>

              {/* price row */}
              <div style={s.priceRow}>
                <span style={s.priceTag}>Ticket: ₹{h.price}</span>
                <span style={s.discountTag}>{h.discount}</span>
              </div>

              {/* beautiful hill button */}
              <div style={s.buttonRow}>
                <button
  className="hill-book-btn"
  onClick={() =>
    nav("/ticket", {
      state: {
        attraction: h.name,       // hill name
        category: "Hill Trip",    // category for ticket page
        basePrice: h.price,       // ticket price
      },
    })
  }
>
  ⛰️ Book Hill Trip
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
