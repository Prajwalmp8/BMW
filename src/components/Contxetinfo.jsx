import React from 'react'

const Contxetinfo = () => {
  return (
    <div className="contact-info-container">
      <h2 className="contact-heading">📞 BMW Contact Information</h2>

      <div className="contact-card">
        <p><strong>📍 Address:</strong> BMW Showroom, 123 Luxury Road, Bengaluru, India</p>
        <p><strong>📧 Email:</strong> support@bmwservice.com</p>
        <p><strong>📞 Phone:</strong> +91 98765 43210</p>
        <p><strong>⏰ Working Hours:</strong> Mon - Sat: 9:00 AM - 7:00 PM</p>
      </div>

      <div className="contact-map">
        <iframe
          title="BMW Showroom Location"
          src="https://www.google.com/maps/embed?pb=YOUR_GOOGLE_MAPS_EMBED_LINK"
          width="100%"
          height="300"
          style={{ border: 0, borderRadius: "12px", boxShadow: "0px 0px 10px 10px black" }}
          allowFullScreen
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}

export default Contxetinfo
