import React, { useState } from 'react';
import './App.css';

// Import all images
import e255 from './components/Ellipse 255.png';
import e256 from './components/Ellipse 256.png';
import e257 from './components/Ellipse 257.png';
import e258 from './components/Ellipse 258.png';
import e259 from './components/Ellipse 259.png';
import e260 from './components/Ellipse 260.png';
import e261 from './components/Ellipse 261.png';
import e263 from './components/Ellipse 263.png';
import e264 from './components/Ellipse 264.png';
import e265 from './components/Ellipse 265.png';
import e266 from './components/Ellipse 266.png';
import e267 from './components/Ellipse 267.png';
import e268 from './components/Ellipse 268.png';
import e269 from './components/Ellipse 269.png';
import e270 from './components/Ellipse 270.png';
import img348 from './components/image 348.png';
import img348_1 from './components/image 348 (1).png';

// Import new vectors and polygons
import ellipse736 from './components/Ellipse 736.png';
import poly1 from './components/Polygon 1.png';
import poly3 from './components/Polygon 3.png';
import rect657 from './components/Rectangle 657.png';
import rect658 from './components/Rectangle 658.png';
import rect661 from './components/Rectangle 661.png';
import vec2510 from './components/Vector 2510.png';
import vec2510_1 from './components/Vector 2510 (1).png';
import vec2511 from './components/Vector 2511.png';
import vec2517 from './components/Vector 2517.png';
import vec5 from './components/Vector 5.png';
import vec2519 from './components/Vector 2519.png';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="app-container">

      {/* Decorative vectors that span across sections */}
      <img src={vec2517} alt="" className="decorative-vector" style={{ position: 'absolute', top: '900px', right: '0', zIndex: '-2', width: '60%' }} />

      {/* Topbar */}
      <nav className="topbar">
        <div className="logo">Elementum</div>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#studio">Studio</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
          <a href="#faqs">FAQs</a>
        </div>
        <div className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <div className="line"></div>
          <div className="line"></div>
        </div>

        {/* Dropdown Menu */}
        {isMenuOpen && (
          <div className="mobile-menu">
            <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
            <a href="#studio" onClick={() => setIsMenuOpen(false)}>Studio</a>
            <a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
            <a href="#faqs" onClick={() => setIsMenuOpen(false)}>FAQs</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        {/* Left Squiggles */}
        <img src={vec2510} alt="" className="decorative-vector" style={{ position: 'absolute', top: '350px', left: '-20px', width: '100px' }} />

        <h1 className="hero-title">
          The <span className="thinkers">thinkers</span> and<br />
          doers were <span className="changing">changing</span><br />
          the <span className="status-quo">status Quo</span> with
        </h1>

        {/* Right Purple Semi-Circle */}
        <img src={ellipse736} alt="" className="decorative-vector hero-ellipse" />

        {/* About text moved up into hero section */}
        <p className="about-text" style={{ marginTop: '40px' }}>
          We are a team of strategists, designers communicators, researchers. Togeather,<br />
          we belive that progress only hghappens when you refuse to play things safe.
        </p>

        {/* Avatars scattered below the hero text */}
        <div className="hero-avatars-container">
          <img src={e255} alt="Avatar" className="floating-avatar" style={{ top: '60%', left: '5%', width: '180px', height: '180px' }} />
          <img src={e256} alt="Avatar" className="floating-avatar" style={{ top: '40%', left: '15%', width: '150px', height: '150px' }} />

          <img src={e257} alt="Avatar" className="floating-avatar" style={{ top: '10%', left: '30%', width: '190px', height: '190px' }} />

          <img src={e258} alt="Avatar" className="floating-avatar" style={{ top: '65%', left: '38%', width: '160px', height: '160px' }} />

          <img src={e259} alt="Avatar" className="floating-avatar" style={{ top: '30%', left: '55%', width: '170px', height: '170px' }} />
          <img src={e260} alt="Avatar" className="floating-avatar" style={{ top: '55%', left: '63%', width: '160px', height: '160px' }} />

          <img src={e261} alt="Avatar" className="floating-avatar" style={{ top: '15%', left: '78%', width: '190px', height: '190px' }} />
          <img src={e263} alt="Avatar" className="floating-avatar" style={{ top: '50%', right: '2%', width: '170px', height: '170px' }} />
        </div>
      </section>

      {/* Tomorrow Section */}
      <section className="section" style={{ position: 'relative', paddingBottom: '50px' }}>
        {/* Pink Glow */}
        <div style={{ position: 'absolute', top: '10%', left: '30%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(255,194,234,0.6) 0%, rgba(255,255,255,0) 70%)', zIndex: -1 }}></div>

        <div>
          <h2 className="section-title">
            <span className="tomorrow-text">Tomorrow</span> should<br />
            be better than <span style={{ background: 'var(--green-bg)', borderRadius: '30px', padding: '0 20px' }}>today</span>
          </h2>
          <p className="section-text" style={{ marginTop: '20px' }}>
            We are a team of strategists, designers communicators, researchers.<br />
            Togeather, we belive that progress only happens when you refuse<br />
            to play things safe.
          </p>
          <div className="read-more">
            Read more <span className="line-arrow"></span>
          </div>
        </div>
        <div className="section-image-container">
          <img src={img348} alt="Tomorrow team" className="circle-img" style={{ zIndex: 2, position: 'relative' }} />
          <img src={rect657} alt="" className="decorative-vector" style={{ position: 'absolute', top: '-10px', right: '-40px', width: '150px', zIndex: 1, transform: 'rotate(15deg)' }} />
        </div>
      </section>

      {/* Progress Section */}
      <section className="section" style={{ flexDirection: 'row-reverse', paddingTop: '50px' }}>
        <div>
          <h2 className="section-title">
            <span style={{ background: 'var(--green-bg)', borderRadius: '30px', padding: '0 20px' }}>See</span> how we can<br />
            help you <span className="progress-text">progress</span>
          </h2>
          <p className="section-text" style={{ marginTop: '20px' }}>
            We add a layer of fearless insights and action that allows change<br />
            makers to accelerate their progress in areas such as brand, design<br />
            digital, comms and social research.
          </p>
          <div className="read-more">
            Read more <span className="line-arrow"></span>
          </div>
        </div>
        <div className="section-image-container">
          <img src={img348_1} alt="Progress team" className="circle-img" style={{ zIndex: 2, position: 'relative' }} />
          <img src={poly1} alt="" className="decorative-vector" style={{ position: 'absolute', bottom: '-40px', right: '40px', width: '150px', zIndex: 3 }} />
          <img src={poly3} alt="" className="decorative-vector" style={{ position: 'absolute', top: '100px', left: '-50px', width: '120px', zIndex: 1 }} />
        </div>
      </section>

      {/* Offers Section */}
      <section style={{ padding: '150px 150px 100px 150px', position: 'relative' }}>
        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '80px' }}>
          What we <span style={{ background: 'var(--green-bg)', borderRadius: '40px', padding: '0 20px' }}>can</span><br />
          <span className="offer-text">offer</span> you!
        </h2>

        <div className="offer-list" style={{ maxWidth: '100%', margin: '0' }}>
          <div className="offer-item" style={{ borderTop: '1px solid #E0E0E0' }}>
            <div className="small-text">Office of multiple<br />interest content</div>
            <div className="large-text">Colaborative & partnership</div>
            <div className="arrow" style={{ fontWeight: '300' }}>⟶</div>
          </div>
          <div className="offer-item">
            <div className="small-text">The hanger US Air force<br />digital experimental</div>
            <div className="large-text">We talk about our weight</div>
            <div className="arrow" style={{ fontWeight: '300' }}>⟶</div>
          </div>
          <div className="offer-item">
            <div className="small-text">Delta faucet content,<br />social, digital</div>
            <div className="large-text" style={{ position: 'relative' }}>
              Piloting digital confidence
              {/* Overlapping icon */}
              <img src={rect661} alt="Overlap icon" style={{ position: 'absolute', right: '15%', top: '50%', transform: 'translateY(-50%)', width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover' }} />
            </div>
            <div className="arrow" style={{ fontWeight: '300' }}>⟶</div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="testimonial-section" style={{ position: 'relative' }}>
        <h2 className="testimonial-title">
          <span style={{ background: 'var(--green-bg)', borderRadius: '40px', padding: '0 20px' }}>What</span> our customer<br />
          says <span className="offer-text">About Us</span>
        </h2>

        <div className="testimonial-box">
          <span className="quote-icon left" style={{ fontFamily: 'Georgia, serif', color: '#C4D6CB' }}>❝</span>
          <p className="testimonuial-quote" style={{ fontSize: '16px', color: '#333', maxWidth: '700px', margin: '0 auto', position: 'relative', zIndex: 3 }}>
            Elementum  delivered the site with inthe timeline<br />
            as they requested. In the end, the client found a 50%<br />
            increase in traffic with in days since its launch. They<br />
            also had an impressive ability to use technologies that<br />
            the company hasn't used, which have also proved to<br />
            be easy to use and reliable
          </p>
          <span className="quote-icon right" style={{ fontFamily: 'Georgia, serif', color: '#C4D6CB' }}>❞</span>
        </div>

        {/* Scattered Avatars */}
        {/* Left Side */}
        <img src={e264} alt="Avatar" className="floating-avatar" style={{ top: '20%', left: '8%', width: '100px', height: '100px' }} />
        <img src={e265} alt="Avatar" className="floating-avatar" style={{ top: '48%', left: '4%', width: '60px', height: '60px' }} />
        <img src={e266} alt="Avatar" className="floating-avatar" style={{ top: '50%', left: '12%', width: '170px', height: '170px' }} />
        <img src={e267} alt="Avatar" className="floating-avatar" style={{ bottom: '10%', left: '5%', width: '100px', height: '100px' }} />

        {/* Right Side */}
        <img src={e268} alt="Avatar" className="floating-avatar" style={{ top: '20%', right: '8%', width: '110px', height: '110px' }} />
        <img src={e270} alt="Avatar" className="floating-avatar" style={{ top: '32%', right: '18%', width: '70px', height: '70px' }} />
        <img src={e255} alt="Avatar" className="floating-avatar" style={{ top: '48%', right: '16%', width: '90px', height: '90px' }} />
        <img src={e269} alt="Avatar" className="floating-avatar" style={{ bottom: '10%', right: '5%', width: '180px', height: '180px' }} />
      </section>

      {/* Footer */}
      <footer className="footer">
        {/* Decorative vectors */}
        <img src={vec2519} alt="Red arrows" className="footer-arrows" style={{ position: 'absolute', top: '5px', left: '37%', transform: 'translateX(-50%)', width: '150px' }} />

        <h2 className="footer-title">Subscribe to<br />our newsletter</h2>
        <p className="footer-subtitle">To make your stay special and even more memorable</p>
        <button className="subscribe-btn">Subscribe Now</button>

        <hr className="footer-divider" />

        <div className="footer-links-grid">
          <div className="footer-column">
            <h4>Company</h4>
            <ul>
              <li>Home</li>
              <li>Studio</li>
              <li>Service</li>
              <li>Blog</li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Terms & Policies</h4>
            <ul>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
              <li>Explore</li>
              <li>Accesibility</li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Follow Us</h4>
            <ul>
              <li>Instagram</li>
              <li>LinkedIn</li>
              <li>Youtube</li>
              <li>Twitter</li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Terms & Policies</h4>
            <ul>
              <li>1498w Fluton ste, STE<br />2D Chicgo, IL 63867.</li>
              <li><br />(123) 456789000</li>
              <li><br />info@elementum.com</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>©2023 Elementum. All rights reserved</p>
        </div>

        <div className="footer-ellipse"></div>
      </footer>

    </div>
  );
}

export default App;
