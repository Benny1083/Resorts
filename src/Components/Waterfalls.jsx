import React from "react";
import { useNavigate } from "react-router-dom";

export default function Waterfalls() {
  const nav = useNavigate();

  const falls = [
    {
      name: "Talakona",
      img: "https://imgstaticcontent.lbb.in/lbbnew/wp-content/uploads/sites/2/2017/05/28193544/TalakonaWaterfalls1.jpg",
      desc: "Highest waterfall in Andhra Pradesh (~270 ft) inside Sri Venkateswara NP.",
      history:
        "Located near Tirupati, Talakona is also known for the Lord Siddheswara Swamy Temple and has long been a devotional & nature spot.",
      price: 799,
      discount: "20% OFF",
    },
    {
      name: "Tada Falls (Ubbalamadugu)",
      img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/19/33/c4/ee/photo3jpg.jpg?w=1200&h=1200&s=1",
      desc: "Popular day-trip waterfall in Chittoor district — involves rugged trekking.",
      history:
        "Tada Falls is a favorite with nearby city visitors; the trek through rocky terrain and pools makes it a lively weekend destination.",
      price: 699,
      discount: "18% OFF",
    },
    {
      name: "Nagalapuram Falls",
      img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/92/f3/05/nagalapuram-falls-is.jpg?w=800&h=500&s=1",
      desc: "Multi-level cascades with striking rock formations.",
      history:
        "Known for its layered cascades and quiet pools, Nagalapuram is a scenic spot prized by photographers and trekkers.",
      price: 649,
      discount: "15% OFF",
    },
    {
      name: "Rampa (Rampachodavaram) Falls",
      img: "https://mntoursntravels.com/wp-content/uploads/2025/05/image-2-edited.png",
      desc: "Forest waterfall in East Godavari near Rampachodavaram.",
      history:
        "Rampa Falls lies in a densely-forested area and is connected to local village life and riverine culture.",
      price: 599,
      discount: "12% OFF",
    },
    {
      name: "Ethipothala",
      img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/11/5a/c3/dc/photo4jpg.jpg?w=1200&h=1200&s=1",
      desc: "A tri-stream cascade that drops into a calm lagoon.",
      history:
        "Formed where three streams meet, Ethipothala is both a scenic and culturally visited site — historically used for small pilgrimages.",
      price: 749,
      discount: "20% OFF",
    },
    {
      name: "Kailasakona",
      img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0a/ae/c7/ca/kailasakona-waterfalls.jpg?w=1200&h=-1&s=1",
      desc: "A serene waterfall in Chittoor district, known for a temple nearby.",
      history:
        "Kailasakona is popular for its temple and natural pools; visitors come for both spirituality and picnics.",
      price: 579,
      discount: "10% OFF",
    },
    {
      name: "Katiki Falls",
      img: "https://images.picxy.com/cache/2019/7/5/ad097f3daf32fce98afa30ef8a7c6a40.jpg",
      desc: "Near Borra Caves on the way to Araku — scenic and tucked into green ridges.",
      history:
        "Katiki is a lovely stop near Araku; it complements local cave and hill tourism and is a refreshing break for travelers.",
      price: 669,
      discount: "15% OFF",
    },
    {
      name: "Tarabu (Pittalabora)",
      img: "https://content3.jdmagicbox.com/comp/visakhapatnam/q7/0891px891.x891.230301082409.q2q7/catalogue/tarabu-waterfalls-visakhapatnam-tourist-attraction-TJHfJ9qH3n.jpg",
      desc: "Lush-green waterfall, scenic and less crowded.",
      history:
        "Tarabu / Pittalabora is valued for its greenery and tranquil environment — an offbeat escape in the Eastern Ghats.",
      price: 629,
      discount: "12% OFF",
    },
    {
      name: "Polluru",
      img: "https://images.picxy.com/cache/2018/11/14/74352d9b03c4e9b45429f31d281e0b5d.jpg",
      desc: "Offbeat waterfall in the Eastern Ghats.",
      history:
        "Polluru is an offbeat destination, best for travelers who prefer quiet natural spots away from big crowds.",
      price: 559,
      discount: "10% OFF",
    },
    {
      name: "Devarapalli",
      img: "https://content3.jdmagicbox.com/v2/comp/visakhapatnam/f3/0891px891.x891.220315222421.n9f3/catalogue/devarapalli-waterfalls-devarapalli-visakhapatnam-water-parks-AxxgmDyemb.jpg",
      desc: "Multi-tiered cascades with forested surroundings.",
      history:
        "Devarapalli's tiered cascades and forest setting make it apt for short treks and nature exploration.",
      price: 639,
      discount: "15% OFF",
    },
  ];

  const s = {
    page: {
      minHeight: "100vh",
      background:
        "url('https://t3.ftcdn.net/jpg/02/14/52/44/360_F_214524451_LXXWMRWQ7glWwoyysjQtlwMNP1Igqnh2.jpg') center/cover fixed",
      padding: 20,
      color: "#fff",
      textAlign: "center",
      fontFamily: "Poppins, sans-serif",
      position: "relative",
      overflow: "hidden",
    },
    overlay: { position: "absolute", inset: 0, background: "rgba(2,6,10,0.5)", zIndex: 0 },
    grid: {
      maxWidth: 1100,
      margin: "22px auto",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
      gap: 20,
      position: "relative",
      zIndex: 2,
    },
    card: {
      background: "rgba(255,255,255,0.04)",
      borderRadius: 16,
      overflow: "hidden",
      boxShadow: "0 18px 40px rgba(0,0,0,0.6)",
      transition: "transform .18s ease, box-shadow .18s ease",
      cursor: "pointer",
      display: "flex",
      flexDirection: "column",
      minHeight: 390,
    },
    imgWrap: { height: 260, overflow: "hidden" },
    img: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      transition: "transform .6s ease",
    },
    name: { margin: "12px 14px 6px", fontSize: 20, fontWeight: 800 },
    desc: {
      margin: "0 14px 8px",
      fontSize: 14,
      color: "#e6fff9",
      textAlign: "justify",
    },
    history: {
      margin: "0 14px 10px",
      fontSize: 13,
      color: "#ffdca3",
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

    buttonRow: { margin: "0 14px 14px", marginTop: "auto" },

    back: {
      marginTop: 24,
      padding: "12px 28px",
      borderRadius: 28,
      fontSize: 16,
      border: "none",
      background: "linear-gradient(90deg,#0b6b5b,#19a894)",
      color: "#fff",
      cursor: "pointer",
      boxShadow: "0 12px 30px rgba(0,0,0,0.4)",
      position: "relative",
      zIndex: 2,
    },
  };

  return (
    <>
      <style>{`
        @keyframes rise { 
          from{opacity:0;transform:translateY(22px)} 
          to{opacity:1;transform:none} 
        }

        .fall-card { animation: rise .68s ease both; }
        .fall-card:hover { 
          transform: translateY(-8px) scale(1.03); 
          box-shadow: 0 30px 80px rgba(0,0,0,0.7); 
        }
        .fall-card:hover img { transform: scale(1.06); }

        @media (max-width:520px) { 
          .fall-card { margin-bottom:10px } 
          .imgWrap{ height:200px !important } 
        }

        /* BEAUTIFUL WATERFALL BUTTON (different colors from Hills/Seas) */
        .falls-book-btn {
          width: 100%;
          padding: 11px 18px;
          border-radius: 999px;
          border: none;
          cursor: pointer;
          background: linear-gradient(135deg,#0ea5e9,#22c55e,#38bdf8);
          background-size: 230% 230%;
          color: #ecfeff;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 10px 26px rgba(8,47,73,0.7);
          transition:
            transform .2s ease,
            box-shadow .2s ease,
            background-position .45s ease;
        }

        .falls-book-btn:hover {
          background-position: 100% 0;
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 16px 38px rgba(8,47,73,0.85);
        }

        .falls-book-btn:active {
          transform: translateY(0) scale(.98);
          box-shadow: 0 8px 20px rgba(8,47,73,0.6);
        }
      `}</style>

      <div style={s.page}>
        <div style={s.overlay} />

        <h1
          style={{
            fontSize: 34,
            margin: 8,
            position: "relative",
            zIndex: 2,
          }}
        >
          💧 Waterfalls of Andhra Pradesh
        </h1>
        <p
          style={{
            maxWidth: 880,
            margin: "0 auto 14px",
            color: "#dffbf9",
            position: "relative",
            zIndex: 2,
          }}
        >
          Talakona, Tada, Nagalapuram, Ethipothala, Rampachodavaram and many more — scenic cascades across the state.
        </p>

        <div style={s.grid}>
          {falls.map((f, i) => (
            <article
              key={f.name}
              className="fall-card"
              style={{ ...s.card, animationDelay: `${i * 0.06}s` }}
              onMouseMove={(e) => {
                const el = e.currentTarget;
                const rect = el.getBoundingClientRect();
                const dx =
                  (e.clientX - rect.left - rect.width / 2) /
                  (rect.width / 2);
                const dy =
                  (e.clientY - rect.top - rect.height / 2) /
                  (rect.height / 2);
                el.style.transform = `perspective(900px) rotateX(${
                  -dy * 3.5
                }deg) rotateY(${dx * 5.5}deg)`;
                const img = el.querySelector("img");
                if (img)
                  img.style.transform = `translate(${dx * 6}px, ${
                    dy * 6
                  }px) scale(1.03)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "none";
                const img = e.currentTarget.querySelector("img");
                if (img) img.style.transform = "none";
              }}
            >
              <div style={s.imgWrap} className="imgWrap">
                <img src={f.img} alt={f.name} style={s.img} />
              </div>

              <h3 style={s.name}>{f.name}</h3>
              <p style={s.desc}>{f.desc}</p>
              <p style={s.history}>{f.history}</p>

              {/* price row */}
              <div style={s.priceRow}>
                <span style={s.priceTag}>Ticket: ₹{f.price}</span>
                <span style={s.discountTag}>{f.discount}</span>
              </div>

              {/* beautiful waterfall button */}
              <div style={s.buttonRow}>
                <button
  className="falls-book-btn"
  onClick={() =>
    nav("/ticket", {
      state: {
        attraction: f.name,
        category: "Waterfall Trip",
        basePrice: f.price ?? 150,
      },
    })
  }
>
  💧 Book Waterfall Trip
</button>

              </div>
            </article>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 10 }}>
          <button style={s.back} onClick={() => nav("/attractions")}>
            ← Back to Explore
          </button>
        </div>
      </div>
    </>
  );
}
