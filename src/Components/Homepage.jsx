import React from 'react';
import { Link } from 'react-router-dom';

function Homepage() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif' , margin: 0, padding: 0 }}>
      {/* Header */}
      <header style={{ background: 'linear-gradient(135deg,  #c1440ea9 0%, #770ce2ff 100%)', color: '#fff', padding: '15px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <img src="https://static.vecteezy.com/system/resources/previews/020/292/678/non_2x/bg-brand-initial-letters-monogram-with-green-dot-bg-brand-icon-free-vector.jpg" alt="Ap Tourism Logo" style={{ width: '40px', height: '30px', marginRight: '10px' }} />
          <h1 style={{ margin: 0, fontSize: '30px', fontWeight: 'bold' }}>Ap Tourism</h1>
        </div>
        <nav>
          <Link to="/signin" style={{ color: '#fff', margin: '0 15px', textDecoration: 'none', transition: 'color 0.3s ease', fontWeight: '500' }} onMouseOver={(e) => e.target.style.color = '#ffd700'} onMouseOut={(e) => e.target.style.color = '#fff'}>Sign In</Link>
          <Link to="/signup" style={{ color: '#fff', margin: '0 15px', textDecoration: 'none', transition: 'color 0.3s ease', fontWeight: '500' }} onMouseOver={(e) => e.target.style.color = '#ffd700'} onMouseOut={(e) => e.target.style.color = '#fff'}>Sign Up</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section style={{ backgroundImage: 'url(https://e1.pxfuel.com/desktop-wallpaper/311/526/desktop-wallpaper-guru-s-pick-for-our-godavari.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', height: '700px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(45deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 100%)', zIndex: 1 }}></div>
        <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(2px)', padding: '30px', borderRadius: '15px', border: '1px solid rgba(255,255,255,0.2)', zIndex: 2, position: 'relative', animation: 'fadeInUp 1s ease-out' }}>
          <h2 style={{ margin: '0 0 10px 0', fontSize: '36px', fontWeight: 'bold', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>Welcome To Ap Tourism</h2>
          <p style={{ margin: '0 0 20px 0', fontSize: '18px', textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
            Discover the best places amidst Andhra Pradesh's natural beauty - explore the serene backwaters of Konaseema
          </p>
          <Link to="/signin" style={{ textDecoration: 'none' }}>
            <button style={{ padding: '12px 24px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#fff', border: 'none', borderRadius: '25px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold', transition: 'transform 0.3s ease, box-shadow 0.3s ease', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }} onMouseOver={(e) => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 6px 20px rgba(0,0,0,0.3)'; }} onMouseOut={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)'; }}>
              Explore Now
            </button>
          </Link>
        </div>
        <style>{`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </section>

      {/* Scrolling Images Section */}
      <section style={{ padding: '40px 20px', backgroundColor: '#f9f9f9', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '20px', fontSize: '28px', color: '#333' }}>Explore The Beauty of Andhra Pradesh</h2>
        <div style={{ overflow: 'hidden', width: '100%', position: 'relative' }}>
          <div style={{ display: 'flex', width: 'calc(250px * 10)', animation: 'scroll 20s linear infinite' }}>
            <img src="https://www.shutterstock.com/image-photo/lush-greenery-palm-trees-coconut-600nw-2105817077.jpg" alt="Lush Greenery" style={{ width: '250px', height: '150px', marginRight: '10px', borderRadius: '10px' }} />
            <img src="https://english.cdn.zeenews.com/sites/default/files/2020/10/13/892434-vizag-beach.gif" alt="Vizag Beach" style={{ width: '250px', height: '150px', marginRight: '10px', borderRadius: '10px' }} />
            <img src="https://i0.wp.com/apeejay.news/wp-content/uploads/2024/10/231024-Rajahmundry-01.jpg?resize=740%2C476&ssl=1" alt="Rajahmundry" style={{ width: '250px', height: '150px', marginRight: '10px', borderRadius: '10px' }} />
            <img src="https://media1.thrillophilia.com/filestore/8f794r29iiybjh03dlhwc2yc6iyc_1599461457_Dindi.jpg" alt="Dindi" style={{ width: '250px', height: '150px', marginRight: '10px', borderRadius: '10px' }} />
            <img src="https://imgstaticcontent.lbb.in/lbbnew/wp-content/uploads/2018/04/25100651/dindi7-2.jpg" alt="Dindi 2" style={{ width: '250px', height: '150px', marginRight: '10px', borderRadius: '10px' }} />
            {/* Duplicate for continuous scroll */}
            <img src="https://www.shutterstock.com/image-photo/lush-greenery-palm-trees-coconut-600nw-2105817077.jpg" alt="Lush Greenery" style={{ width: '250px', height: '150px', marginRight: '10px', borderRadius: '10px' }} />
            <img src="https://english.cdn.zeenews.com/sites/default/files/2020/10/13/892434-vizag-beach.gif" alt="Vizag Beach" style={{ width: '250px', height: '150px', marginRight: '10px', borderRadius: '10px' }} />
            <img src="https://i0.wp.com/apeejay.news/wp-content/uploads/2024/10/231024-Rajahmundry-01.jpg?resize=740%2C476&ssl=1" alt="Rajahmundry" style={{ width: '250px', height: '150px', marginRight: '10px', borderRadius: '10px' }} />
            <img src="https://media1.thrillophilia.com/filestore/8f794r29iiybjh03dlhwc2yc6iyc_1599461457_Dindi.jpg" alt="Dindi" style={{ width: '250px', height: '150px', marginRight: '10px', borderRadius: '10px' }} />
            <img src="https://imgstaticcontent.lbb.in/lbbnew/wp-content/uploads/2018/04/25100651/dindi7-2.jpg" alt="Dindi 2" style={{ width: '250px', height: '150px', marginRight: '10px', borderRadius: '10px' }} />
          </div>
        </div>
        <style>{`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </section>

      {/* Footer */}
      <footer style={{ background: 'linear-gradient(135deg, #16e03bdb 0%, #770ce2ff 100%)', color: '#fff', textAlign: 'center', padding: '20px', marginTop: '0px' }}>
        <p style={{ margin: 0, fontSize: '16px' }}>&copy; 2023 Ap tourism. All rights reserved.</p>
      </footer>
    </div>
  );
}
export default Homepage;
