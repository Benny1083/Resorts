// src/Components/Crops.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

function Crops() {
  const nav = useNavigate();

  const crops = [
    {
      name: "Paddy (Rice) Cultivation",
      img: "https://thumbs.dreamstime.com/b/andhrapradesh-rice-bowl-india-also-major-producer-exporter-rice-paddy-fields-scenic-tourist-293350171.jpg",
      desc: "Paddy is the primary agricultural crop and Konaseema is known as the 'rice bowl' of Andhra Pradesh. It is cultivated in both the Kharif (monsoon) and Rabi seasons.",
      history: "The region boasts lush green paddy fields and achieves high yields, with expectations of several lakh metric tonnes of paddy expected per season. Farmers often sell a significant portion of their produce for seed purposes to get a premium price. The government supports farmers through procurement centers and insurance schemes like 'Dr. YSR Vuchita Pantala Bima Padhakam'.",
      price: 299,
      discount: "20% OFF",
    },
    {
      name: "Coconut Cultivation and Industry",
      img: "https://s3.ap-south-1.amazonaws.com/media.oktelugu.com/wp-content/uploads/2021/09/east-godavari-district-kobbari.webp",
      desc: "Referred to as 'KalpaVriksha' (the Tree of Heaven) due to its vast utility, coconut cultivation is a cornerstone of the Konaseema economy, which accounts for over 50% of the state's coconut area.",
      history: "Coconuts are grown on over 54,000 hectares, with the district reporting India's highest yield per hectare (15,964 fruits). While most are sold as mature nuts or tender coconuts, the region is developing value-added products like copra, virgin coconut oil, coconut shell charcoal, activated carbon, and Nata-de-coco. The Coconut Development Board (CDB) supports small and marginal farmers with planting assistance and a Coconut Palm Insurance Scheme.",
      price: 349,
      discount: "18% OFF",
    },
    {
      name: "Banana Cultivation",
      img: "https://images.pexels.com/photos/15876338/pexels-photo-15876338.jpeg?cs=srgb&dl=pexels-jonathanborba-15876338.jpg&fm=jpg",
      desc: "Banana is a significant horticulture crop in the district.",
      history: "It is frequently encouraged as an intercrop within coconut plantations, providing an additional source of income for farmers and maximizing land use.",
      price: 249,
      discount: "12% OFF",
    },
    {
      name: "Aquaculture",
      img: "https://th-i.thgim.com/public/incoming/pwfhrw/article70013712.ece/alternates/FREE_1200/DSC_1050.JPG",
      desc: "Aquaculture plays a vital role in the district's economy, contributing alongside traditional agriculture.",
      history: "The sector involves farming shrimps, black tiger prawns, crabs, and various fish. Export of aqua products is a major part of the local economy, though expansion in coastal areas raises environmental concerns like salinity intrusion into freshwater.",
      price: 399,
      discount: "15% OFF",
    },
    {
      name: "Other Crops",
      img: "https://t3.ftcdn.net/jpg/01/17/82/52/360_F_117825265_rOF5SE5y4MtbIPJAF18qexRRatDZVA4C.jpg",
      desc: "Other important crops for the region include pulses, horticulture, spices, and tubers.",
      history: "Pulses: Red gram, green gram, and black gram are grown, often during the Rabi season in fallow paddy fields. Horticulture: Mango, cashew nut, oil palm, and cocoa are also grown. Spices & tubers: Black pepper, vanilla, and yam are cultivated, sometimes as intercrops with coconut.",
      price: 229,
      discount: "10% OFF",
    },
  ];

  const s = {
    page: {
      minHeight: "100vh",
      background:
        "url('https://images.pexels.com/photos/539282/pexels-photo-539282.jpeg') center/cover fixed",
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
      margin: "0 18px 10px",
      fontSize: 14,
      textAlign: "justify",
      color: "#ffe4b5",
      fontStyle: "italic",
    },
    priceRow: {
      margin: "4px 18px 12px",
      display: "flex",
      gap: 10,
      alignItems: "center",
      flexWrap: "wrap",
    },
    priceTag: {
      padding: "5px 12px",
      backgroundColor: "#dcfce7",
      color: "#166534",
      borderRadius: 999,
      fontWeight: 800,
      fontSize: 13,
    },
    discountTag: {
      padding: "5px 12px",
      backgroundColor: "#fef3c7",
      color: "#92400e",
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
        .crop-card{ animation: slideIn .8s ease both; position:relative; }
        .crop-card:hover{ box-shadow:0 25px 60px rgba(0,0,0,0.8), 0 0 15px rgba(34,197,94,0.7); transform:translateY(-8px) rotateY(5deg); }
        .crop-card:hover img{ transform:scale(1.08); }

        /* sparkle effect */
        .sparkle{ position:absolute; width:4px; height:4px; background:#fff; border-radius:50%; animation: sparkle 2s linear infinite; }
        @keyframes sparkle { 0%{opacity:0;transform:scale(0)} 50%{opacity:1;transform:scale(1)} 100%{opacity:0;transform:scale(0)} }

        /* farm booking button */
        .crop-book-btn {
          width: 100%;
          padding: 10px 16px;
          border-radius: 999px;
          border: none;
          cursor: pointer;
          background: linear-gradient(135deg,#22c55e,#16a34a,#65a30d);
          background-size: 230% 230%;
          color: #ecfdf3;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 14px 34px rgba(21,128,61,0.8);
          transition:
            transform .2s ease,
            box-shadow .2s ease,
            background-position .45s ease;
        }
        .crop-book-btn:hover {
          background-position: 100% 0;
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 20px 44px rgba(21,128,61,0.95);
        }
        .crop-book-btn:active {
          transform: translateY(0) scale(.98);
          box-shadow: 0 10px 26px rgba(21,128,61,0.8);
        }

        @media (max-width:520px) { .crop-card { margin-bottom: 10px; } }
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
          🌾 Crops of Konaseema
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
          Discover the diverse crops and agricultural heritage of the Konaseema region.
        </p>

        <div style={s.grid}>
          {crops.map((crop, i) => (
            <div
              key={crop.name}
              className="crop-card"
              style={{ ...s.card, animationDelay: `${i * 0.1}s` }}
              onMouseEnter={(e) => {
                const sparkle = document.createElement('div');
                sparkle.className = 'sparkle';
                sparkle.style.left = Math.random() * 100 + '%';
                sparkle.style.top = Math.random() * 100 + '%';
                e.currentTarget.appendChild(sparkle);
                setTimeout(() => sparkle.remove(), 2000);
              }}
            >
              <div style={s.imgWrap}>
                <img src={crop.img} alt={crop.name} style={s.img} />
              </div>

              <h3 style={s.name}>{crop.name}</h3>
              <p style={s.desc}>{crop.desc}</p>

              {crop.history && <p style={s.history}>{crop.history}</p>}

              {/* price + discount */}
              <div style={s.priceRow}>
                <span style={s.priceTag}>Farm Visit: ₹{crop.price}</span>
                <span style={s.discountTag}>{crop.discount}</span>
              </div>

              {/* booking button -> navigate to /ticket with state */}
              <div style={s.buttonRow}>
                <button
                  className="crop-book-btn"
                  onClick={() =>
                    nav('/ticket', {
                      state: {
                        attraction: crop.name,
                        category: 'Farm Visit',
                        basePrice: crop.price,
                      },
                    })
                  }
                >
                  🚜 Book Farm Visit
                </button>
              </div>
            </div>
          ))}
        </div>

        <button style={s.back} onClick={() => nav('/attractions')}>
          ← Back to Explore
        </button>
      </div>
    </>
  );
}

export default Crops;
