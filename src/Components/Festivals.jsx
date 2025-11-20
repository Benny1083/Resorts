// src/Components/Festivals.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

function Festivals() {
  const nav = useNavigate();

  const festivals = [
    {
      name: "Prabhala Teertham",
      img: "https://www.sakshi.com/gallery_images/2024/01/17/Jagganna%20Thota%20Prabhala%20Theertham%202024%20Photos-2.jpg",
      desc: "A 400-year-old traditional ritual and one of the most famous festivals in the Konaseema region. The festival features a grand procession of 'Prabhalu' (chariots) carrying portraits of Lord Siva, constructed with bamboo frames and decorated with colorful paper and lights.",
      history: "Celebrated on Kanuma day, the third day of the four-day Sankranti festival. Villages from about 150 villages in the region, particularly from Ambajipeta, Kothapeta, and Uppalaguptam mandals, bring their Prabhalu to Jaggannathota, a coconut garden in the Ambajipeta mandal. Villages compete over the height of their Prabha. The procession moves through lush green paddy fields and irrigation canals, with villagers carrying the Prabhalu on their shoulders.",
      price: 299,
      discount: "20% OFF",
    },
    {
      name: "Sankranti",
      img: "https://s3.ap-southeast-1.amazonaws.com/images.deccanchronicle.com/dc-Cover-51tksjoep41rh9180i9c8rt2l4-20220109015829.Medi.jpeg",
      desc: "The major festival in the Konaseema region, marking the end of the harvest and a time of renewal.",
      history: "The festival takes place over several days, typically from January 13 to 16, encompassing Bhogi, Sankranti, and Kanuma. Includes the special regional ritual of Prabhala Teertham.",
      price: 249,
      discount: "15% OFF",
    },
    {
      name: "Konaseema Utsav",
      img: "https://dc-cdn.s3-ap-southeast-1.amazonaws.com/dc-Cover-06dodnca56fdvaadpak1rbtm53-20160407064315.Medi.jpeg",
      desc: "A festival that showcases the culture and natural beauty of the Konaseema area. It includes a 2k run, displays of prominent temple replicas, and various cultural programs.",
      history: "Celebrated in the village of Muramalla, Polavaram mandal.",
      price: 199,
      discount: "12% OFF",
    },
    {
      name: "Lakshmi Narasimha Swamy Kalyanam",
      img: "https://cdn.myportfolio.com/0511b80da9b603f26f068f61352ed098/cd126233-6f0a-4e43-a956-3c80c3f5412a_rw_1920.jpg?h=1d6f9da42d12cc867713d6f590f4b958",
      desc: "A temple festival celebrating the divine marriage ceremony of Lord Lakshmi Narasimha Swamy. Thousands of devotees attend the festivities.",
      history: "Celebrated in the village of Antarvedi.",
      price: 220,
      discount: "10% OFF",
    },
    {
      name: "Appanapalli Temple Festival",
      img: "https://mountainvalley.in/assets/images/appanapalli-temple-1000x504-800x403.jpg",
      desc: "A festival celebrating Lord Venkateshwara, known locally as Sri Bala Balaji.",
      history: "Celebrated at the Appanapalli Temple in the Konaseema district.",
      price: 210,
      discount: "8% OFF",
    },
    {
      name: "Ugadi",
      img: "https://i.ytimg.com/vi/aDexiEGfrTA/maxresdefault.jpg",
      desc: "The Telugu New Year, also celebrated in the region.",
      history: "Marks the beginning of a new year in the Telugu calendar.",
      price: 180,
      discount: "10% OFF",
    },
    {
      name: "Vinayaka Chaturthi",
      img: "https://media.easemytrip.com/media/Blog/India/637026969456214167/637026969456214167MUaflz.jpg",
      desc: "A festival dedicated to Lord Ganesha.",
      history: "Celebrated to seek blessings from Lord Ganesha for prosperity and wisdom.",
      price: 160,
      discount: "8% OFF",
    },
    {
      name: "Ankamma Festival",
      img: "https://templesofindia.org/assets/compressed/a62e247c0c585165277b18dbaef4a02d_undefined.jpg",
      desc: "A regional festival also celebrated in Konaseema.",
      history: "A traditional festival honoring the goddess Ankamma.",
      price: 190,
      discount: "10% OFF",
    },
    {
      name: "Shivaratri",
      img: "https://www.pngmagic.com/webp_images/maha-shivaratri-celebration-pictures-in-high-resolution_PlxMa.webp",
      desc: "A Hindu festival dedicated to Lord Shiva.",
      history: "Observed with fasting, prayers, and night-long vigils.",
      price: 170,
      discount: "12% OFF",
    },
    {
      name: "Dussehra",
      img: "https://www.skywaytour.com/media/gallery/2025-07-07-11-13-40-DasaraSpecialTourPackages01.jpg",
      desc: "A Hindu festival celebrated in the region.",
      history: "Dussehra celebrates the victory of good over evil, marking the triumph of Lord Rama over Ravana.",
      price: 230,
      discount: "15% OFF",
    },
  ];

  const s = {
    page: {
      minHeight: "100vh",
      background:
        "url('https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg') center/cover fixed",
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
      background: "rgba(20,0,30,0.7)",
      zIndex: 0,
    },
    grid: {
      maxWidth: 1200,
      margin: "20px auto",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(350px,1fr))",
      gap: 25,
      position: "relative",
      zIndex: 3,
    },
    card: {
      background: "rgba(255,255,255,0.1)",
      borderRadius: 20,
      overflow: "hidden",
      boxShadow: "0 15px 35px rgba(0,0,0,0.6)",
      cursor: "pointer",
      transformStyle: "preserve-3d",
      transition: "transform .2s ease, box-shadow .2s ease",
      border: "1px solid rgba(255,255,255,0.2)",
      display: "flex",
      flexDirection: "column",
      minHeight: 380,
    },
    imgWrap: { overflow: "hidden", height: 250 },
    img: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
      transition: "transform .5s ease",
    },
    name: {
      margin: "15px 18px 8px",
      fontSize: 22,
      fontWeight: 700,
      color: "#fff",
    },
    desc: {
      margin: "0 18px 12px",
      fontSize: 15,
      textAlign: "justify",
      color: "#e0f7ff",
    },
    history: {
      margin: "0 18px 12px",
      fontSize: 14,
      textAlign: "justify",
      color: "#ffe4b5",
      fontStyle: "italic",
    },
    // price row + tags
    priceRow: {
      margin: "4px 18px 12px",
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
      backgroundColor: "#fce7f3",
      color: "#9d174d",
      borderRadius: 999,
      fontWeight: 800,
      fontSize: 13,
    },
    buttonRow: {
      margin: "0 18px 18px",
      marginTop: "auto",
    },
    back: {
      marginTop: 25,
      padding: "12px 18px",
      borderRadius: 12,
      background: "rgba(100,0,150,0.9)",
      border: "none",
      color: "#fff",
      cursor: "pointer",
      fontSize: 16,
      position: "relative",
      zIndex: 3,
    },
  };

  return (
    <>
      <style>{`
        @keyframes pageFade { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:none} }
        /* floating lights */
        .light { position:absolute; border-radius:50%; background:radial-gradient(circle, rgba(255,255,255,0.3), transparent); animation: floatLight 8s ease-in-out infinite; z-index:1; }
        @keyframes floatLight { 0%,100%{transform:translateY(0px) rotate(0deg);opacity:0.3} 50%{transform:translateY(-20px) rotate(180deg);opacity:0.8} }

        /* card slide-in */
        @keyframes slideIn { from{opacity:0;transform:translateX(-30px)} to{opacity:1;transform:none} }
        .fest-card{ animation: slideIn .8s ease both; position:relative; }
        .fest-card:hover{ box-shadow:0 25px 60px rgba(0,0,0,0.8), 0 0 15px rgba(138,43,226,0.6); transform:translateY(-8px) rotateY(5deg); }
        .fest-card:hover img{ transform:scale(1.08); }

        /* sparkle effect */
        .sparkle{ position:absolute; width:4px; height:4px; background:#fff; border-radius:50%; animation: sparkle 2s linear infinite; }
        @keyframes sparkle { 0%{opacity:0;transform:scale(0)} 50%{opacity:1;transform:scale(1)} 100%{opacity:0;transform:scale(0)} }

        /* festival booking button */
        .fest-book-btn {
          width: 100%;
          padding: 10px 16px;
          border-radius: 999px;
          border: none;
          cursor: pointer;
          background: linear-gradient(135deg,#fbbf24,#f97316,#ec4899,#a855f7);
          background-size: 230% 230%;
          color: #fdf2ff;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 14px 34px rgba(124,58,237,0.8);
          transition:
            transform .2s ease,
            box-shadow .2s ease,
            background-position .45s ease;
        }
        .fest-book-btn:hover {
          background-position: 100% 0;
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 20px 44px rgba(124,58,237,0.95);
        }
        .fest-book-btn:active {
          transform: translateY(0) scale(.98);
          box-shadow: 0 10px 26px rgba(124,58,237,0.8);
        }

        @media (max-width:520px) { .fest-card { margin-bottom: 10px; } }
      `}</style>

      <div style={s.page}>
        <div style={s.overlay} />

        <div
          className="light"
          style={{
            top: "10%",
            left: "15%",
            width: 20,
            height: 20,
            animationDelay: "0s",
          }}
        />
        <div
          className="light"
          style={{
            top: "20%",
            right: "20%",
            width: 15,
            height: 15,
            animationDelay: "2s",
          }}
        />
        <div
          className="light"
          style={{
            bottom: "15%",
            left: "25%",
            width: 25,
            height: 25,
            animationDelay: "4s",
          }}
        />
        <div
          className="light"
          style={{
            bottom: "25%",
            right: "10%",
            width: 18,
            height: 18,
            animationDelay: "6s",
          }}
        />

        <h1
          style={{
            fontSize: 32,
            marginBottom: 10,
            position: "relative",
            zIndex: 3,
          }}
        >
          🎉 Festivals of Konaseema
        </h1>
        <p
          style={{
            maxWidth: 900,
            margin: "0 auto 25px",
            color: "#e0f7ff",
            position: "relative",
            zIndex: 3,
          }}
        >
          Discover the vibrant festivals that bring joy, culture, and tradition
          to the Konaseema region.
        </p>

        <div style={s.grid}>
          {festivals.map((fest, i) => (
            <div
              key={fest.name}
              className="fest-card"
              style={{ ...s.card, animationDelay: `${i * 0.1}s` }}
              onMouseEnter={(e) => {
                const sparkle = document.createElement("div");
                sparkle.className = "sparkle";
                sparkle.style.left = Math.random() * 100 + "%";
                sparkle.style.top = Math.random() * 100 + "%";
                e.currentTarget.appendChild(sparkle);
                setTimeout(() => sparkle.remove(), 2000);
              }}
            >
              <div style={s.imgWrap}>
                <img src={fest.img} alt={fest.name} style={s.img} />
              </div>

              <h3 style={s.name}>{fest.name}</h3>
              <p style={s.desc}>{fest.desc}</p>
              {fest.history && <p style={s.history}>{fest.history}</p>}

              {/* price + discount */}
              <div style={s.priceRow}>
                <span style={s.priceTag}>Ticket: ₹{fest.price}</span>
                <span style={s.discountTag}>{fest.discount}</span>
              </div>

              {/* booking button */}
              <div style={s.buttonRow}>
                <button
                  className="fest-book-btn"
                  onClick={() =>
                    nav("/ticket", {
                      state: {
                        attraction: fest.name,
                        category: "Festival Visit",
                        basePrice: fest.price,
                      },
                    })
                  }
                >
                  🎊 Book Festival Visit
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

export default Festivals;
