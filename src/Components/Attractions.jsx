import React from 'react';
import { useNavigate } from "react-router-dom";

function Attractions() {
  const nav = useNavigate();

  const cardStyle = {
    backgroundColor: '#fff',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    overflow: 'hidden',
    transition: 'none',
    cursor: 'pointer',
    opacity: 1
  };

  const priceStyle = {
    display: 'inline-block',
    padding: '4px 8px',
    borderRadius: '999px',
    backgroundColor: '#fef3c7',
    color: '#92400e',
    fontWeight: 'bold',
    fontSize: '13px',
    marginRight: '6px'
  };

  const discountStyle = {
    display: 'inline-block',
    padding: '4px 8px',
    borderRadius: '999px',
    backgroundColor: '#dcfce7',
    color: '#166534',
    fontWeight: 'bold',
    fontSize: '13px'
  };

  const bookBtnStyle = {
    padding: '8px 14px',
    borderRadius: '999px',
    border: 'none',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    background: 'linear-gradient(90deg,#06b6d4,#3b82f6)',
    color: '#fff',
    boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
    whiteSpace: 'nowrap'
  };

  const getHoverStyle = (index) => {
    const styles = [
      { transform: 'translateY(-5px)' },
      { transform: 'scale(1.05)' },
      { transform: 'rotate(2deg)' },
      { opacity: 0.8 },
      { transform: 'translateY(-5px) scale(1.02)' },
      { transform: 'rotate(-2deg) translateY(-3px)' },
      { transform: 'scale(1.03) rotate(1deg)' },
      { opacity: 0.9, transform: 'translateY(-4px)' },
      { transform: 'scale(1.04)' },
      { transform: 'rotate(3deg)' }
    ];
    return styles[index % styles.length];
  };

  const floatingBtn = {
    position: 'fixed',
    bottom: '22px',
    right: '22px',
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    background: 'linear-gradient(90deg,#06b6d4,#3b82f6)',
    border: 'none',
    color: '#fff',
    fontWeight: '900',
    fontSize: '15px',
    cursor: 'pointer',
    boxShadow: '0 10px 28px rgba(0,0,0,0.25)',
    zIndex: '9999',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    transition: 'none'
  };

  const floatingBtnHover = {
    transform: 'scale(1.08)',
    boxShadow: '0 14px 36px rgba(59,130,246,0.45)'
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', margin: 0, padding: 0 }}>
      
      {/* Attractions Section */}
      <section style={{
        padding: '40px 20px',
        backgroundImage: 'url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        minHeight: '100vh',
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.3)',
          zIndex: 1
        }}></div>
        <div style={{ position: 'relative', zIndex: 2 }}>
        <h2 style={{ textAlign: 'center', fontSize: '32px', marginBottom: '30px', color: '#333' }}>
          Explore Andhra Pradesh Attractions
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>

          {/* Rivers Card */}
          <div
            style={cardStyle}
            onClick={() => nav('/rivers')}
            onMouseEnter={(e) => { Object.assign(e.currentTarget.style, getHoverStyle(0)); }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.opacity = '1'; }}
          >
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Nwgbridge.JPG/1200px-Nwgbridge.JPG"
              alt="Rivers" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '20px' }}>
              <h3 style={{ margin: 0, fontSize: '24px', textAlign:'center', color:'#333' }}>Rivers</h3>
              <p style={{ margin: 0, color: '#666', textAlign:'justify' }}>
                Discover the serene rivers of Andhra Pradesh, offering breathtaking views and peaceful boat rides.
              </p>

              <div style={{
                marginTop: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
                flexWrap: 'wrap'
              }}>
                <div>
                  <span style={priceStyle}>Ticket: ₹499</span>
                  <span style={discountStyle}>20% OFF</span>
                </div>
                <button
                  style={bookBtnStyle}
                  onClick={(e) => {
                    e.stopPropagation();
                    nav('/rivers');
                  }}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>

          {/* Seas Card */}
          <div
            style={cardStyle}
            onClick={() => nav('/seas')}
            onMouseEnter={(e) => { Object.assign(e.currentTarget.style, getHoverStyle(1)); }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.opacity = '1'; }}
          >
            <img src="https://media-cdn.tripadvisor.com/media/photo-s/14/fe/f0/33/fairyland-heaven-on-one.jpg"
              alt="Seas" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '20px' }}>
              <h3 style={{ margin: 0, fontSize: '24px', textAlign:'center', color:'#333' }}>Seas</h3>
              <p style={{ margin: 0, color: '#666', textAlign:'justify' }}>
                Experience the vast seas along the AP coastline — perfect for beach lovers.
              </p>

              <div style={{
                marginTop: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
                flexWrap: 'wrap'
              }}>
                <div>
                  <span style={priceStyle}>Ticket: ₹599</span>
                  <span style={discountStyle}>15% OFF</span>
                </div>
                <button
                  style={bookBtnStyle}
                  onClick={(e) => {
                    e.stopPropagation();
                    nav('/seas');
                  }}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>

          {/* Hills Card */}
          <div
            style={cardStyle}
            onClick={() => nav('/hills')}
            onMouseEnter={(e) => { Object.assign(e.currentTarget.style, getHoverStyle(2)); }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.opacity = '1'; }}
          >
            <img src="https://assets.thehansindia.com/h-upload/2024/01/02/1411129-vanjangi-hill.jpg"
              alt="Hills" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '20px' }}>
              <h3 style={{ margin: 0, fontSize: '24px', textAlign:'center', color:'#333' }}>Hills</h3>
              <p style={{ margin: 0, color: '#666', textAlign:'justify' }}>
                Explore lush green hills ideal for trekking and panoramic views.
              </p>

              <div style={{
                marginTop: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
                flexWrap: 'wrap'
              }}>
                <div>
                  <span style={priceStyle}>Ticket: ₹699</span>
                  <span style={discountStyle}>25% OFF</span>
                </div>
                <button
                  style={bookBtnStyle}
                  onClick={(e) => {
                    e.stopPropagation();
                    nav('/hills');
                  }}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>

          {/* Waterfalls Card */}
          <div
            style={cardStyle}
            onClick={() => nav('/waterfalls')}
            onMouseEnter={(e) => { Object.assign(e.currentTarget.style, getHoverStyle(3)); }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.opacity = '1'; }}
          >
            <img src="https://www.godigit.com/content/dam/godigit/directportal/en/contenthm/rampa-falls-east-godavari.jpg"
              alt="Waterfalls" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '20px' }}>
              <h3 style={{ margin: 0, fontSize: '24px', textAlign:'center', color:'#333' }}>Waterfalls</h3>
              <p style={{ margin: 0, color: '#666', textAlign:'justify' }}>
                Marvel at the majestic waterfalls of AP.
              </p>

              <div style={{
                marginTop: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
                flexWrap: 'wrap'
              }}>
                <div>
                  <span style={priceStyle}>Ticket: ₹549</span>
                  <span style={discountStyle}>18% OFF</span>
                </div>
                <button
                  style={bookBtnStyle}
                  onClick={(e) => {
                    e.stopPropagation();
                    nav('/waterfalls');
                  }}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>

          {/* Resorts Card */}
          <div
            style={cardStyle}
            onClick={() => nav('/resorts')}
            onMouseEnter={(e) => { Object.assign(e.currentTarget.style, getHoverStyle(4)); }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.opacity = '1'; }}
          >
            <img src="https://media1.thrillophilia.com/filestore/8f794r29iiybjh03dlhwc2yc6iyc_1599461457_Dindi.jpg"
              alt="Resorts" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '20px' }}>
              <h3 style={{ margin: 0, fontSize: '24px', textAlign:'center', color:'#333' }}>Resorts</h3>
              <p style={{ margin: 0, color: '#666', textAlign:'justify' }}>
                Relax in luxurious resorts surrounded by nature.
              </p>

              <div style={{
                marginTop: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
                flexWrap: 'wrap'
              }}>
                <div>
                  <span style={priceStyle}>Stay from ₹1,999</span>
                  <span style={discountStyle}>30% OFF</span>
                </div>
                <button
                  style={bookBtnStyle}
                  onClick={(e) => {
                    e.stopPropagation();
                    nav('/resorts');
                  }}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>

          {/* Temples Card */}
          <div
            style={cardStyle}
            onClick={() => nav('/temples')}
            onMouseEnter={(e) => { Object.assign(e.currentTarget.style, getHoverStyle(5)); }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.opacity = '1'; }}
          >
            <img src="https://media.architecturaldigest.com/photos/5abaa411fa5f8f776ce61b35/master/w_1600%2Cc_limit/Meenakshi%2520Temple%2520-%2520credit%2520Naya%2520Traveler.jpg"
              alt="Temples" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '20px' }}>
              <h3 style={{ margin: 0, fontSize: '24px', textAlign:'center', color:'#333' }}>Temples</h3>
              <p style={{ margin: 0, color: '#666', textAlign:'justify' }}>
                Visit ancient temples showcasing AP’s cultural heritage.
              </p>

              <div style={{
                marginTop: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
                flexWrap: 'wrap'
              }}>
                <div>
                  <span style={priceStyle}>Ticket: ₹299</span>
                  <span style={discountStyle}>10% OFF</span>
                </div>
                <button
                  style={bookBtnStyle}
                  onClick={(e) => {
                    e.stopPropagation();
                    nav('/temples');
                  }}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>

          {/* Boat Trips Card */}
          <div
            style={cardStyle}
            onClick={() => nav('/boattrip')}
            onMouseEnter={(e) => { Object.assign(e.currentTarget.style, getHoverStyle(6)); }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.opacity = '1'; }}
          >
            <img src="https://images.pexels.com/photos/722995/pexels-photo-722995.jpeg?cs=srgb&dl=pexels-george-desipris-722995.jpg&fm=jpg"
              alt="Boat Trips" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '20px' }}>
              <h3 style={{ margin: 0, fontSize: '24px', textAlign:'center', color:'#333' }}>Boat Trips</h3>
              <p style={{ margin: 0, color: '#666', textAlign:'justify' }}>
                Embark on thrilling boat trips through rivers and backwaters of Andhra Pradesh.
              </p>

              <div style={{
                marginTop: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
                flexWrap: 'wrap'
              }}>
                <div>
                  <span style={priceStyle}>Ticket: ₹799</span>
                  <span style={discountStyle}>22% OFF</span>
                </div>
                <button
                  style={bookBtnStyle}
                  onClick={(e) => {
                    e.stopPropagation();
                    nav('/boattrip');
                  }}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>

          {/* Food Card */}
          <div
            style={cardStyle}
            onClick={() => nav('/food')}
            onMouseEnter={(e) => { Object.assign(e.currentTarget.style, getHoverStyle(7)); }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.opacity = '1'; }}
          >
            <img src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?cs=srgb&dl=pexels-ella-olsson-1640777.jpg&fm=jpg"
              alt="Food" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '20px' }}>
              <h3 style={{ margin: 0, fontSize: '24px', textAlign:'center', color:'#333' }}>Food</h3>
              <p style={{ margin: 0, color: '#666', textAlign:'justify' }}>
                Discover the delicious cuisine of Andhra Pradesh, from spicy curries to sweet treats.
              </p>

              <div style={{
                marginTop: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
                flexWrap: 'wrap'
              }}>
                <div>
                  <span style={priceStyle}>Meal from ₹249</span>
                  <span style={discountStyle}>12% OFF</span>
                </div>
                <button
                  style={bookBtnStyle}
                  onClick={(e) => {
                    e.stopPropagation();
                    nav('/food');
                  }}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>

          {/* Festivals Card */}
          <div
            style={cardStyle}
            onClick={() => nav('/festivals')}
            onMouseEnter={(e) => { Object.assign(e.currentTarget.style, getHoverStyle(8)); }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.opacity = '1'; }}
          >
            <img src="https://images7.alphacoders.com/827/thumb-1920-827788.jpg"
              alt="Festivals" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '20px' }}>
              <h3 style={{ margin: 0, fontSize: '24px', textAlign:'center', color:'#333' }}>Festivals</h3>
              <p style={{ margin: 0, color: '#666', textAlign:'justify' }}>
                Experience the vibrant festivals of Andhra Pradesh, celebrating culture and traditions.
              </p>

              <div style={{
                marginTop: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
                flexWrap: 'wrap'
              }}>
                <div>
                  <span style={priceStyle}>Pass: ₹399</span>
                  <span style={discountStyle}>20% OFF</span>
                </div>
                <button
                  style={bookBtnStyle}
                  onClick={(e) => {
                    e.stopPropagation();
                    nav('/festivals');
                  }}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>

          {/* Crops Card */}
          <div
            style={cardStyle}
            onClick={() => nav('/crops')}
            onMouseEnter={(e) => { Object.assign(e.currentTarget.style, getHoverStyle(9)); }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.opacity = '1'; }}
          >
            <img src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEggOOdQkvKJbefc5dY8SCIPIj8Z43FJPm2AUU2z_LeZ-wUzjESc2eKPJRmI4YEGzlR9ORRgPUhxMo2gGlrYO7ThFKZB68sSocozz190_vHxr6t48n8rUgIZ8ZYbNPX64XZQFFGbJWNNbuiC/s1600/10.jpg"
              alt="Crops" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '20px' }}>
              <h3 style={{ margin: 0, fontSize: '24px', textAlign:'center', color:'#333' }}>Crops</h3>
              <p style={{ margin: 0, color: '#666', textAlign:'justify' }}>
                Discover the diverse crops and agricultural heritage of Andhra Pradesh.
              </p>

              <div style={{
                marginTop: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
                flexWrap: 'wrap'
              }}>
                <div>
                  <span style={priceStyle}>Tour: ₹349</span>
                  <span style={discountStyle}>15% OFF</span>
                </div>
                <button
                  style={bookBtnStyle}
                  onClick={(e) => {
                    e.stopPropagation();
                    nav('/crops');
                  }}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>

        </div>
        </div>
      </section>

      {/* Floating Home Button */}
      <button
        onClick={() => nav('/')}
        style={floatingBtn}
        onMouseEnter={(e) => Object.assign(e.currentTarget.style, floatingBtnHover)}
        onMouseLeave={(e) => Object.assign(e.currentTarget.style, { transform: 'scale(1)', boxShadow: floatingBtn.boxShadow })}
      >
        🏠
      </button>
    </div>
  );
}

export default Attractions;
