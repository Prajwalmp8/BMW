import React from "react";

// Replace with your BMW images
import bmwHero from "../assets/image4.png";
import bmwM3 from "../assets/image.png";
import bmwX5 from "../assets/image1.png";
import bmwI8 from "../assets/image2.png";
import bmw1 from "../assets/image5.png";
import bmw2 from "../assets/image6.png"
import bmw3 from "../assets/image7.png"
import bmw4 from "../assets/image8.png"
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navagation= useNavigate()
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1 className="fade-in">Welcome to BMW</h1>
          <p className="slide-up">
            Experience the ultimate driving machine. BMW blends luxury,
            performance, and cutting-edge technology. Explore our world-class
            range of cars designed to deliver driving pleasure, safety, and
            sustainability.
          </p>
          <button className="explore-btn bounce" onClick={()=>navagation('/Product')}>Explore Models</button>
        </div>
        <div className="hero-image zoom-in">
          <img src={bmwHero} alt="BMW Car" onClick={()=>navagation('/Product')}/>
        </div>
      </section>

      {/* About Section */}
      <section className="about fade-in">
        <h2>About BMW</h2>
        <p>
          Founded in 1916, BMW (Bayerische Motoren Werke AG) has established
          itself as a symbol of performance and prestige. From the legendary M
          Series to the innovative i Series, BMW has consistently set new
          benchmarks in engineering, design, and sustainability.
        </p>
        <p>
          With a focus on electric mobility, autonomous driving, and AI-powered
          features, BMW is shaping the future of transportation while honoring
          its racing heritage. When you drive a BMW, you experience precision,
          safety, and the joy of sheer driving pleasure.
        </p>
        <p>BMW stands for Bayerische Motoren Werke, a symbol of German engineering excellence.</p>
<p>BMW cars combine luxury, performance, and innovative technology to create a unique driving experience.</p>
<p>The brand is known for its precision handling and sporty yet comfortable rides.</p>
<p>BMW offers a wide range of vehicles, including sedans, SUVs, coupes, and electric models.</p>
<p>Its electric and hybrid models reflect the company's commitment to sustainability and eco-friendly mobility.</p>
<p>BMW vehicles are equipped with advanced safety features and world-class crash protection.</p>
<p>The interiors feature premium materials, ergonomic designs, and cutting-edge infotainment systems.</p>
<p>BMW's M Series delivers high-performance engines and sport-tuned suspension for enthusiasts.</p>
<p>The i Series and plug-in hybrids showcase BMW's innovation in electric mobility and AI-driven technology.</p>
<p>Owning a BMW represents prestige, reliability, and the joy of sheer driving pleasure.</p>

      </section>

      {/* Why Choose BMW */}
      <section className="features slide-up">
        <h2>Why Choose BMW?</h2>
        <div className="feature-grid">
          <div className="feature-card hover-zoom">
            <h3>⚡ Performance</h3>
            <p>High-performance engines delivering speed and precision.</p>
          </div>
          <div className="feature-card hover-zoom">
            <h3>🌱 Sustainability</h3>
            <p>Electric & hybrid models with eco-friendly engineering.</p>
          </div>
          <div className="feature-card hover-zoom">
            <h3>🛡️ Safety</h3>
            <p>Advanced driver assistance and world-class safety ratings.</p>
          </div>
          <div className="feature-card hover-zoom">
            <h3>🎨 Design</h3>
            <p>Elegant German craftsmanship with luxurious interiors.</p>
          </div>
          <div className="feature-card hover-zoom">
            <h3>🚀 Innovation</h3>
            <p>AI, autonomous driving, and futuristic connectivity.</p>
          </div>
          <div className="feature-card hover-zoom">
  <h3>⚡ Performance</h3>
  <p>Unmatched engine power with smooth acceleration and control.</p>
</div>

<div className="feature-card hover-zoom">
  <h3>🛡️ Safety</h3>
  <p>Equipped with world-class safety systems and crash protection.</p>
</div>

<div className="feature-card hover-zoom">
  <h3>🎨 Design</h3>
  <p>Iconic German craftsmanship with modern luxury aesthetics.</p>
</div>

<div className="feature-card hover-zoom">
  <h3>🚀 Innovation</h3>
  <p>AI-powered features and autonomous driving capabilities.</p>
</div>

<div className="feature-card hover-zoom">
  <h3>🎵 Entertainment</h3>
  <p>Premium sound systems and advanced infotainment experience.</p>
</div>

<div className="feature-card hover-zoom">
  <h3>🛣️ Driving Comfort</h3>
  <p>Adaptive suspension ensuring smooth rides on any terrain.</p>
</div>

<div className="feature-card hover-zoom">
  <h3>🌍 Global Trust</h3>
  <p>Trusted worldwide with a strong legacy since 1916.</p>
</div>

<div className="feature-card hover-zoom">
  <h3>♻️ Sustainability</h3>
  <p>Commitment to eco-friendly technology and electric mobility.</p>
</div>

<div className="feature-card hover-zoom">
  <h3>📱 Connectivity</h3>
  <p>BMW ConnectedDrive with real-time apps, maps, and remote features.</p>
</div>

<div className="feature-card hover-zoom">
  <h3>🏆 Prestige</h3>
  <p>Owning a BMW symbolizes success, innovation, and luxury lifestyle.</p>
</div>

          <div className="feature-card hover-zoom">
            <h3>🌱 Sustainability</h3>
            <p>Electric & hybrid models with eco-friendly engineering.</p>
          </div>
        </div>
      </section>

     

      {/* Car Models Section */}
      <section className="models slide-up">
        <h2>Our Popular Models</h2>
        <div className="model-grid">
          <div className="model-card hover-zoom">
            <img src={bmwM3} alt="BMW M3"  onClick={()=>navagation("Product")}/>
            <h3>BMW M3</h3>
            <p>Starting at ₹85,00,000</p>
          </div>
          <div className="model-card hover-zoom">
            <img src={bmwX5} alt="BMW X5" onClick={()=>navagation("Product")}/>
            <h3>BMW X5</h3>
            <p>Starting at ₹95,00,000</p>
          </div>
          <div className="model-card hover-zoom">
            <img src={bmwI8} alt="BMW i8" onClick={()=>navagation("Product")} />
            <h3>BMW i8</h3>
            <p>Starting at ₹2,602,00,000</p>
          </div>
           <div className="model-card hover-zoom">
            <img src={bmw2} alt="BMW i8" onClick={()=>navagation("Product")}/>
            <h3>BMW i8</h3>
            <p>Starting at ₹2,52,00,000</p>
          </div>
           <div className="model-card hover-zoom">
            <img src={bmw1} alt="BMW i8" onClick={()=>navagation("Product")} />
            <h3>BMW i8</h3>
            <p>Starting at ₹2,45,00,000</p>
          </div>
           <div className="model-card hover-zoom">
            <img src={bmw3} alt="BMW i8" onClick={()=>navagation("Product")} />
            <h3>BMW i8</h3>
            <p>Starting at ₹4,62,00,000</p>
          </div>
           <div className="model-card hover-zoom">
            <img src={bmw4} alt="BMW i8"onClick={()=>navagation("Product")} />
            <h3>BMW i8</h3>
            <p>Starting at ₹3,62,00,000</p>
          </div>
           <div className="model-card hover-zoom">
            <img src={bmwM3} alt="BMW i8" onClick={()=>navagation("Product")}/>
            <h3>BMW i8</h3>
            <p>Starting at ₹1,62,00,000</p>
          </div>
        </div>
      </section>

       {/* Advantages Section */}
      <section className="advantages fade-in">
        <h2>The BMW Advantage</h2>
        <ul>
          <li>✔️ World-class German engineering</li>
          <li>✔️ Wide network of service centers</li>
          <li>✔️ Premium resale value</li>
          <li>✔️ Commitment to sustainability & electric future</li>
          <li>✔️ Driving experience unmatched by competitors</li>
          <li>German engineering excellence</li>
  <li>Iconic brand reputation worldwide</li>
  <li>Precision handling and control</li>
  <li>High-performance engines</li>
  <li>Luxurious interiors with premium materials</li>
  <li>Smooth and comfortable ride quality</li>
  <li>Advanced driver-assistance systems (ADAS)</li>
  <li>Futuristic digital cockpit displays</li>
  <li>Powerful turbocharged engines</li>
  <li>Efficient hybrid and electric models</li>
  <li>Superior build quality and durability</li>
  <li>Cutting-edge infotainment system (iDrive)</li>
  <li>Responsive touch and voice controls</li>
  <li>Customizable driving modes (Eco, Comfort, Sport)</li>
  <li>Aerodynamic designs</li>
  <li>Strong resale value compared to competitors</li>
  <li>Worldwide service and support network</li>
  <li>Wide range of models (Sedans, SUVs, Coupes, EVs)</li>
  <li>Elegant exterior styling</li>
  <li>High safety ratings in crash tests</li>

        </ul>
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
