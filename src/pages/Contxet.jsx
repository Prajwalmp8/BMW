import React from 'react'
import { useNavigate } from 'react-router-dom';

const Contxet = () => {
  const navigate = useNavigate();
   
  return (
    <div className="contact-container">
      <h1 className="contact-title">Contact</h1>

      <div className="contact-info">
        <p><strong>📍 Address:</strong> BMW Showroom, 123 Luxury Avenue, Bengaluru, Karnataka, India</p>
        <p><strong>📞 Phone:</strong> +91 98765 43210</p>
        <p><strong>📧 Email:</strong> support@bmwservice.com</p>
        <p><strong>⏰ Working Hours:</strong> Mon – Sat: 9:00 AM – 7:00 PM</p>
        <p><strong>🌐 Website:</strong> www.bmw.com</p>
      </div>

      <div className="contact-button">
        <button onClick={() => navigate("info")}>Contact Info</button>
        <button onClick={() => navigate("from")}>Contact Form</button>
      </div>
    </div>
  );
  
}

export default Contxet;
