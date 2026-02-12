import React from "react";
import { useNavigate } from "react-router-dom";
import { FaCar, FaUser, FaPlus } from "react-icons/fa";

// BMW images
import bmwHero from "../assets/image4.png";
import bmwM3 from "../assets/image.png";
import bmwX5 from "../assets/image1.png";
import bmwI8 from "../assets/image2.png";
import bmw1 from "../assets/image5.png";
import bmw2 from "../assets/image6.png";
import bmw3 from "../assets/image7.png";
import bmw4 from "../assets/image8.png";
import video from "../assets/13103349_1920_1080_60fps.mp4";



const Home = () => {
  const navagation = useNavigate();

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="marquee-container">
          <div className="marquee-content">
            <span>
              The Ultimate Driving Machine • Sheer Driving Pleasure • Innovation • Performance • Luxury • Since 1916 •{" "}
            </span>
            <span>
              The Ultimate Driving Machine • Sheer Driving Pleasure • Innovation • Performance • Luxury • Since 1916 •{" "}
            </span>
          </div>
        </div>

        <div className="hero-text">
          <h1 className="fade-in">Welcome to BMW</h1>
          <p className="slide-up">
            Experience the ultimate driving machine. BMW blends luxury,
            performance, and cutting-edge technology. Explore our world-class
            range of cars designed to deliver driving pleasure, safety, and
            sustainability.
          </p>
          <button className="explore-btn bounce" onClick={() => navagation("/Product")}>
            Explore Models
          </button>
        </div>

        <div className="hero-image driving-car">
          <img src={bmwHero} alt="BMW Car" onClick={() => navagation("/Product")} />
        </div>
      </section>

      {/* --- “Find Your BMW” Section --- */}
      <section className="find-bmw">
        <h1 className="find-title">Find your BMW.</h1>
        <div className="find-options">
          <div className="find-card">
            <FaCar className="find-icon" />
            <h2>Find a new car.</h2>
            <button className="find-btn" onClick={() => navagation("/Product")}>
              Search now
            </button>
          </div>

          <div className="find-card">
            <div className="find-icon-wrapper">
              <FaCar className="find-icon" />
              <FaUser className="find-overlay" />
            </div>
            <h2>Book a test drive.</h2>
            <button className="find-btn">Request a test drive</button>
          </div>

          <div className="find-card">
            <div className="find-icon-wrapper">
              <FaCar className="find-icon" />
              <FaPlus className="find-plus" />
            </div>
            <h2>Build your own.</h2>
            <button className="find-btn">Configure & Price</button>
          </div>
        </div>
      </section>

      {/* Video Banner Section */}
      <section className="video-banner">
        <div className="video-overlay"></div>
        <video src={video} autoPlay loop muted playsInline className="video-bg" />
        <div className="video-content">
          <h1>Sheer Driving Pleasure</h1>
          <p>Discover the next generation of driving performance.</p>
          <button className="video-btn" onClick={() => navagation("/Product")}>
            Discover More
          </button>
        </div>
      </section>



      {/* Car Models Section */}
      <section className="models slide-up">
        <h2>Our Popular Models</h2>
        <div className="model-grid">
          {[bmwM3, bmwX5, bmwI8, bmw2, bmw1, bmw3, bmw4].map((car, index) => (
            <div className="model-card hover-zoom" key={index}>
              <img src={car} alt="BMW model" onClick={() => navagation("Product")} />
              <h3>BMW Model {index + 1}</h3>
              <p>Starting at ₹{80 + index * 10},00,000</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">
            <h2>BMW</h2>
            <p>The Ultimate Driving Machine</p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li>Home</li>
              <li>About</li>
              <li>Models</li>
              <li>Contact</li>
            </ul>
          </div>

          <div className="footer-contact">
            <h3>Contact Us</h3>
            <p>Email: support@bmw.com</p>
            <p>Phone: +91 98765 43210</p>
            <p>Location: Manachanahalli, Hassan</p>
          </div>

          <div className="footer-social">
            <h3>Follow Us</h3>
            <p>🌐 Facebook | 🐦 Twitter | 📸 Instagram | ▶️ YouTube</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} BMW. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
