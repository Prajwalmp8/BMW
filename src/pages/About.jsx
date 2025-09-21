import React from "react";

import bmwLogo from "../assets/image1.png"; // Add BMW logo image
import bmwCar1 from "../assets/image2.png";
import bmwCar2 from "../assets/image4.png";
import bmwCar3 from "../assets/image8.png";

const About = () => {
  return (
    <div className="about-container">

      {/* Hero Section */}
      <section className="about-hero">
        <img src={bmwLogo} alt="BMW Logo" className="fade-in" />
        <h1 className="fade-in">About BMW</h1>
        <p className="slide-up">
          BMW, Bayerische Motoren Werke AG, is a German luxury automobile, motorcycle, and engine manufacturing company founded in 1916.
        </p>
        <p>
          For over a century, BMW has delivered vehicles that combine performance, luxury, and cutting-edge technology. Each BMW is designed with precision, engineering excellence, and the philosophy of “Sheer Driving Pleasure.”
        </p>
      </section>

      {/* History Section */}
      <section className="about-history fade-in">
        <h2>Our History</h2>
        <p>
          BMW was founded in 1916 as an aircraft engine manufacturer. After World War I, BMW shifted to motorcycles and eventually luxury automobiles. 
        </p>
        <p>
          Over the decades, BMW became a symbol of engineering excellence and driving performance. With iconic models like the BMW 3 Series, M Series, and X Series, BMW continues to set benchmarks in the automotive world.
        </p>
        <p>
          Today, BMW is recognized globally for luxury, precision, and innovation in automotive engineering.
        </p>
        <img src={bmwCar1} alt="BMW Vintage" className="zoom-in" />
      </section>

      {/* Engineering Excellence */}
      <section className="about-engineering slide-up">
        <h2>Engineering Excellence</h2>
        <p>
          BMW vehicles are engineered with the highest standards of precision and performance. The combination of lightweight design, powerful engines, and aerodynamic structures delivers superior handling.
        </p>
        <p>
          Every BMW is built with a focus on efficiency, safety, and longevity. From high-performance petrol engines to hybrid and electric drivetrains, BMW excels in technology integration.
        </p>
        <ul>
          <li>Innovative suspension systems</li>
          <li>Precision steering and braking</li>
          <li>Advanced transmission systems</li>
          <li>High-performance turbocharged engines</li>
          <li>All-electric i Series with long-range capability</li>
        </ul>
      </section>

      {/* Performance Section */}
      <section className="about-performance fade-in">
        <h2>Performance</h2>
        <p>
          BMW cars are celebrated for their high-performance characteristics. The M Series, Z Series, and other sport models deliver dynamic driving experiences with precision control.
        </p>
        <p>
          Performance is not only about speed; it is about responsiveness, handling, and safety. BMW’s advanced driver assistance systems and adaptive dynamics ensure optimal driving in all conditions.
        </p>
        <img src={bmwCar2} alt="BMW Performance Car" className="zoom-in" />
      </section>

      {/* Sustainability Section */}
      <section className="about-sustainability slide-up">
        <h2>Sustainability & Electric Mobility</h2>
        <p>
          BMW is committed to sustainability. The company produces hybrid and fully electric vehicles to reduce environmental impact.
        </p>
        <p>
          The BMW i Series, including the i3 and i8, showcases the company’s dedication to eco-friendly mobility, combining performance with electric efficiency.
        </p>
        <ul>
          <li>Regenerative braking technology</li>
          <li>Battery-electric vehicles</li>
          <li>Plug-in hybrid vehicles</li>
          <li>Use of sustainable materials in interiors</li>
          <li>Research in hydrogen fuel cell technology</li>
        </ul>
      </section>

      {/* Safety Section */}
      <section className="about-safety fade-in">
        <h2>Safety Features</h2>
        <p>
          Safety is a core priority for BMW. The vehicles are equipped with advanced driver assistance, adaptive safety systems, and world-class crash protection.
        </p>
        <p>
          Features include lane-keeping assist, adaptive cruise control, automatic emergency braking, and multiple airbags, ensuring passenger safety in every journey.
        </p>
      </section>

      {/* Luxury Section */}
      <section className="about-luxury slide-up">
        <h2>Luxury & Comfort</h2>
        <p>
          BMW interiors are crafted for maximum comfort and style. High-quality leather, elegant trim, ergonomic seats, and ambient lighting create a first-class driving environment.
        </p>
        <p>
          Every detail is meticulously designed, from the digital dashboard to the touch-sensitive infotainment controls.
        </p>
        <img src={bmwCar3} alt="BMW Luxury Interior" className="zoom-in" />
      </section>

      {/* Iconic Models */}
      <section className="about-models fade-in">
        <h2>Iconic Models</h2>
        <p>
          BMW offers a wide range of vehicles for all preferences:  
          Sedans (3 Series, 5 Series, 7 Series), SUVs (X1, X3, X5, X7), Sports (M Series), Electric (i Series), and Coupes/Convertibles (Z Series, 8 Series).
        </p>
        <ul>
          <li>M Series: Ultimate performance vehicles</li>
          <li>X Series: Luxury and family SUVs</li>
          <li>i Series: Electric and hybrid innovation</li>
          <li>7 Series: Executive luxury sedans</li>
          <li>8 Series: High-performance grand tourers</li>
        </ul>
      </section>

      {/* Innovation & Technology */}
      <section className="about-innovation slide-up">
        <h2>Innovation & Technology</h2>
        <p>
          BMW continuously innovates in automotive technology. From autonomous driving research to AI-assisted features, BMW ensures the future of mobility is smarter and safer.
        </p>
        <p>
          Key innovations include ConnectedDrive, gesture controls, intelligent navigation, and predictive maintenance systems.
        </p>
      </section>

      {/* Achievements & Awards */}
      <section className="about-achievements fade-in">
        <h2>Achievements & Awards</h2>
        <ul>
          <li>Multiple “Car of the Year” awards worldwide</li>
          <li>Top safety ratings from Euro NCAP and IIHS</li>
          <li>Recognized for best electric and hybrid cars</li>
          <li>Leading luxury brand in multiple markets</li>
          <li>Continued innovation in sustainability and design</li>
        </ul>
      </section>

      {/* Closing Section */}
      <section className="about-closing slide-up">
        <h2>Why BMW?</h2>
        <p>
          BMW represents a unique blend of luxury, performance, and innovation. Driving a BMW is not just transportation; it’s an experience of precision, engineering, and sheer driving pleasure.
        </p>
        <p>
          With over 100 years of heritage, BMW continues to set the benchmark in the automotive industry, inspiring trust, passion, and excitement in drivers worldwide.
        </p>
      </section>

    </div>
  );
};

export default About;
