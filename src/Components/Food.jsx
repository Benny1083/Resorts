import React from "react";
import { useNavigate } from "react-router-dom";

function Food() {
  const nav = useNavigate();

  const generalFoods = [
    {
      name: "Pulihora",
      img: "https://t3.ftcdn.net/jpg/10/67/48/64/360_F_1067486415_u9jUba09onqWizvIUXBUwvNMN8u1R93U.jpg",
      desc: "A tangy and spicy tamarind or lemon rice preparation, often prepared during festivals.",
      price: 120,
      discount: "10% OFF",
    },
    {
      name: "Pesarattu & Upma",
      img: "https://res.cloudinary.com/roundglass/image/upload/v1753187552/rg/collective/media/rg-food-in-upma-mla-pesarattu-rakesh-raghunathan-may2022-001-16x9-1753187551759.jpg",
      desc: "A popular breakfast where a green gram dosa-like crepe is served with a side of upma.",
      price: 150,
      discount: "12% OFF",
    },
    {
      name: "Gongura Pachadi",
      img: "https://www.godavarivantillu.com/cdn/shop/products/gongura-pickle-nilva-pachadi-842_1200x1200.jpg?v=1638984595",
      desc: "A fiery, tangy pickle made from sorrel leaves, a staple side dish in many Andhra meals.",
      price: 90,
      discount: "8% OFF",
    },
    {
      name: "Chepala Pulusu",
      img: "https://southindianrecipes.in/wp-content/uploads/2021/07/Chepala-Pulusu.jpg",
      desc: "A spicy and sour fish curry with a tamarind base, best enjoyed the day after preparation.",
      price: 260,
      discount: "15% OFF",
    },
    {
      name: "Hyderabadi Biryani",
      img: "https://t4.ftcdn.net/jpg/05/81/48/89/360_F_581488930_jSWEv0Pd7fXqvV7llro7YCD3l0JfHdEA.jpg",
      desc: "A classic biryani of the region, layered with fragrant rice, spices and tender meat.",
      price: 320,
      discount: "18% OFF",
    },
    {
      name: "Kunda Biryani",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-S_nTBudIbbCzSSV71UOWvl3LQs8MdB-qPKchfqcYrep1dYcIJY05CiqS6ogIDSh7N64&usqp=CAU",
      desc: "A flavorful and aromatic biryani from Andhra, slow-cooked in handi-style pots.",
      price: 340,
      discount: "15% OFF",
    },
    {
      name: "Sweets (Tirupati Laddu, Bandar Laddu)",
      img: "https://www.godavarivantillu.com/cdn/shop/products/bandar-laddu-tokkudu-235_1200x1200.jpg?v=1638885758",
      desc: "Famous temple prasadam like Tirupati Laddu and coastal Bandar Laddu from Machilipatnam.",
      price: 180,
      discount: "10% OFF",
    },
  ];

  const konaseemaFoods = [
    {
      name: "Seafood Delicacies",
      img: "https://img.freepik.com/free-photo/seafood-plate-with-shrimps-mussels-lobsters-served-with-lemon_140725-8798.jpg",
      desc: "Peethala Vepudu (crab fry) and Royyala Iguru (prawns curry) are highly popular coastal dishes.",
      price: 420,
      discount: "18% OFF",
    },
    {
      name: "Konaseema Kodi Pulao",
      img: "https://vivahabhojanambu.co.in/wp-content/uploads/2020/12/Ulvacharu-Kodi-Pulao-1.jpg",
      desc: "The region's unique chicken pulao, lifted by coconut flavour and village-style spices.",
      price: 280,
      discount: "12% OFF",
    },
    {
      name: "Kakinada Kaaja / Madatha Kaaja",
      img: "https://srisaibakthanjaneyasweets.in/wp-content/uploads/2023/03/Madata-Kaja.jpg",
      desc: "A famous layered, deep-fried pastry dipped in sugar or jaggery syrup, born in Kakinada.",
      price: 160,
      discount: "10% OFF",
    },
    {
      name: "Pootharekulu (Aathreyapuram)",
      img: "https://www.atpu.in/cdn/shop/articles/Atreyapuram-Putharekulu-A-Sweet-Delight-with-a-Prestigious-GI-Tag-Atreyapuram-Putharekulu-Buy-Online-Original-Putharekulu-Made-In-Atreyapuram-231.png?v=1704459002",
      desc: "Delicate, wafer-thin rice sheets stuffed with ghee and sugar or jaggery, a GI-tagged sweet.",
      price: 200,
      discount: "15% OFF",
    },
    {
      name: "Bellam Gavvalu",
      img: "https://www.godavarivantillu.com/cdn/shop/products/bellam-gavvalu-original-godavari-recipe-445.png?v=1638882730",
      desc: "Shell-shaped, deep-fried bites made from dough and coated lovingly in jaggery syrup.",
      price: 140,
      discount: "10% OFF",
    },
    {
      name: "Rajahmundry Rose Milk",
      img: "https://b.zmtcdn.com/data/pictures/chains/6/21203166/db71608456f0d9625cc8b0c58d9ab85e.jpg?fit=around|750:500&crop=750:500;*,*",
      desc: "A refreshing drink with variants like Kova Rosemilk and Semiya Rosemilk, loved in Godavari region.",
      price: 70,
      discount: "5% OFF",
    },
  ];

  const cardStyle = {
    backgroundColor: "#ffffffe1",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    overflow: "hidden",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
  };

  const priceRow = {
    marginTop: "12px",
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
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
    backgroundColor: "#fee2e2",
    color: "#b91c1c",
    borderRadius: 999,
    fontWeight: 800,
    fontSize: 13,
  };

  const buttonRow = {
    marginTop: "14px",
    textAlign: "center",
  };

  // Floating bottom-right Home button styles
  const floatingBtn = {
    position: "fixed",
    bottom: "22px",
    right: "22px",
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    background: "linear-gradient(90deg,#06b6d4,#3b82f6)",
    border: "none",
    color: "#fff",
    fontWeight: "900",
    fontSize: "15px",
    cursor: "pointer",
    boxShadow: "0 10px 28px rgba(0, 0, 0, 0.91)",
    zIndex: "9999",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    transition: "all 0.3s ease",
  };

  const floatingBtnHover = {
    transform: "scale(1.08)",
    boxShadow: "0 14px 36px rgba(59,130,246,0.45)",
  };

  const renderFoodCard = (f) => (
    <div
      key={f.name}
      style={cardStyle}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = "0 10px 24px rgba(0,0,0,0.18)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = cardStyle.boxShadow;
      }}
    >
      <img
        src={f.img}
        alt={f.name}
        style={{ width: "100%", height: "200px", objectFit: "cover" }}
      />
      <div style={{ padding: "20px", display: "flex", flexDirection: "column", flex: 1 }}>
        <h3
          style={{
            margin: 0,
            fontSize: "24px",
            textAlign: "center",
            color: "#333",
          }}
        >
          {f.name}
        </h3>
        <p
          style={{
            margin: "8px 0 0",
            color: "#666",
            textAlign: "justify",
            flexGrow: 1,
          }}
        >
          {f.desc}
        </p>

        {/* price & discount */}
        <div style={priceRow}>
          <span style={priceTag}>From ₹{f.price}</span>
          <span style={discountTag}>{f.discount}</span>
        </div>

        {/* booking button */}
        <div style={buttonRow}>
          <button
            className="food-book-btn"
            onClick={() =>
              alert(`Food combo booked: ${f.name} starting from ₹${f.price}! 🍽️`)
            }
          >
            🍽️ Book Food 
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        margin: 0,
        padding: 0,
        backgroundImage:
          "url(https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
      }}
    >
      {/* button css */}
      <style>{`
        .food-book-btn {
          padding: 10px 16px;
          border-radius: 999px;
          border: none;
          cursor: pointer;
          background: linear-gradient(120deg,#fb923c,#f97316,#ef4444);
          background-size: 230% 230%;
          color: #fff7ed;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          box-shadow: 0 10px 26px rgba(127,29,29,0.55);
          transition:
            transform .2s ease,
            box-shadow .2s ease,
            background-position .45s ease;
        }
        .food-book-btn:hover {
          background-position: 100% 0;
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 16px 34px rgba(127,29,29,0.75);
        }
        .food-book-btn:active {
          transform: translateY(0) scale(.98);
          box-shadow: 0 8px 20px rgba(127,29,29,0.65);
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-10px);
          }
          60% {
            transform: translateY(-5px);
          }
        }
      `}</style>

      {/* Food Section */}
      <section
        style={{
          padding: "40px 20px",
          background: "rgba(255, 255, 255, 0)",
          minHeight: "100vh",
          borderRadius: "20px 20px 0 0",
          marginTop: "20px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "32px",
            marginBottom: "30px",
            color: "#333",
          }}
        >
          Famous Andhra Pradesh Foods
        </h2>

        <h3
          style={{
            textAlign: "center",
            fontSize: "24px",
            marginBottom: "20px",
            color: "#555",
          }}
        >
          General Andhra Cuisine
        </h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "20px",
            maxWidth: "1200px",
            margin: "0 auto 40px",
          }}
        >
          {generalFoods.map(renderFoodCard)}
        </div>

        <h3
          style={{
            textAlign: "center",
            fontSize: "24px",
            marginBottom: "20px",
            color: "#555",
          }}
        >
          Signature Konaseema Foods
        </h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "20px",
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          {konaseemaFoods.map(renderFoodCard)}
        </div>
      </section>

      {/* Floating Home Button */}
      <button
        onClick={() => nav("/")}
        style={floatingBtn}
        onMouseEnter={(e) =>
          Object.assign(e.currentTarget.style, floatingBtnHover)
        }
        onMouseLeave={(e) =>
          Object.assign(e.currentTarget.style, {
            transform: "scale(1)",
            boxShadow: floatingBtn.boxShadow,
          })
        }
      >
        🏠
      </button>

      {/* Back to Explore Button */}
      <button
        onClick={() => nav("/attractions")}
        style={{
          position: "fixed",
          bottom: "100px",
          right: "22px",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          background: "linear-gradient(90deg,#ff6b6b,#feca57)",
          border: "none",
          color: "#fff",
          fontWeight: "900",
          fontSize: "12px",
          cursor: "pointer",
          boxShadow: "0 10px 28px rgba(0,0,0,0.25)",
          zIndex: "9999",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          transition: "all 0.3s ease",
          animation: "bounce 2s infinite",
        }}
        onMouseEnter={(e) =>
          Object.assign(e.currentTarget.style, {
            transform: "scale(1.08)",
            boxShadow: "0 14px 36px rgba(255,107,107,0.45)",
            animation: "none",
          })
        }
        onMouseLeave={(e) =>
          Object.assign(e.currentTarget.style, {
            transform: "scale(1)",
            boxShadow: "0 10px 28px rgba(0,0,0,0.25)",
            animation: "bounce 2s infinite",
          })
        }
      >
        ←
      </button>
    </div>
  );
}

export default Food;
