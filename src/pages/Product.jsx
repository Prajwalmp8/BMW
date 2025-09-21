import React from "react";


// BMW Product Images
import bmwM3 from "../assets/image5.png";
import bmwX5 from "../assets/image8.png";
import bmwI8 from "../assets/image7.png";
import bmwX7 from "../assets/image4.png";
import bmw7Series from "../assets/image2.png";
import bmwZ4 from "../assets/image8.png";
import { useNavigate } from "react-router-dom";

const products = [
  {
    name: "BMW M3",
    image: bmwM3,
    price: "₹85,00,000",
    features: [
      "High-performance engine",
      "Sport-tuned suspension",
      "Luxury interior",
      "Advanced driver assistance",
    ],
  },
  {
    name: "BMW X5",
    image: bmwX5,
    price: "₹95,00,000",
    features: [
      "Luxury SUV",
      "All-wheel drive",
      "Spacious interior",
      "Advanced infotainment system",
    ],
  },
  {
    name: "BMW i8",
    image: bmwI8,
    price: "₹2,62,00,000",
    features: [
      "Hybrid electric engine",
      "Futuristic design",
      "Autonomous driving features",
      "Eco-friendly performance",
    ],
  },
  {
    name: "BMW X7",
    image: bmwX7,
    price: "₹1,25,00,000",
    features: [
      "Full-size luxury SUV",
      "Seven seats",
      "Panoramic sunroof",
      "Advanced navigation system",
    ],
  },
  {
    name: "BMW 7 Series",
    image: bmw7Series,
    price: "₹1,40,00,000",
    features: [
      "Executive luxury sedan",
      "AI-powered driving",
      "Premium leather interior",
      "Advanced climate control",
    ],
  },
  {
    name: "BMW Z4",
    image: bmwZ4,
    price: "₹75,00,000",
    features: [
      "Convertible sports car",
      "Dynamic handling",
      "Luxury interior",
      "Performance exhaust system",
    ],
  },
];

const Product = () => {
  const nana=useNavigate()
  
  return (
    <div className="products-container">

      {/* Hero Section */}
      <section className="products-hero fade-in">
        <h1>Explore BMW Cars</h1>
        <p>
          Discover the ultimate driving machines. BMW vehicles combine luxury,
          performance, and cutting-edge technology for unmatched driving pleasure.
        </p>
      </section>

      {/* Products Grid */}
      <section className="product-grid slide-up">
        {products.map((car, index) => (
          <div key={index} className="product-card hover-zoom">
            <img src={car.image} alt={car.name} className="zoom-in" />
            <h3>{car.name}</h3>
            <p className="price"> Price : {car.price}</p>
            <ul>
              {car.features.map((feature, i) => (
                <li key={i}>✔️ {feature}</li>
              ))}
            </ul>
            <button className="buy-btn bounce"  onClick={()=>nana('ProductLayout')}>Buy Now</button>
          </div>
        ))}
      </section>

      {/* Testimonials / Highlights Section */}
      <section className="highlights fade-in">
        <h2>Why BMW?</h2>
        <p>
          BMW delivers precision engineering, world-class luxury, and innovative technology. Every model represents unmatched driving performance and style.
        </p>
        <ul>
          <li>⚡ Performance tuned for exhilaration</li>
          <li>🌱 Sustainable hybrid & electric options</li>
          <li>🛡️ World-class safety standards</li>
          <li>🎨 Elegant German craftsmanship</li>
          <li>🚀 Futuristic AI-assisted driving features</li>
        </ul>
      </section>

      {/* Footer Section */}
      <footer className="products-footer fade-in">
        <div className="footer-content">
          <h3>BMW Official Website</h3>
          <p>© {new Date().getFullYear()} BMW. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Product;
