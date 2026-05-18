import React from 'react';
const Contact = () => {
  return (
    <div className="contact-page">
      <h1>Contact Us</h1>

      <section className="contact-info">
        <div className="contact-details">
          <h2>Our Store</h2>
          <p><strong>Address:</strong> 123 Diamond Street, Suite 101, New York, NY 10001, USA</p>
          <p><strong>Phone:</strong> +1 (123) 456-7890</p>
          <p><strong>Email:</strong> <a href="mailto:info@yourjewelryshop.com">info@PurestDiamonds.com</a></p>
        </div>

        <div className="map-container">
          <h2>Find Us On The Map</h2>
          {/* Embedded Google Map */}
          <iframe
            title="Google Map Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.424693872018!2d-74.00601568460509!3d40.71277617933158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a11c848b5f7%3A0x92e2e0e2490e6234!2s123%20Diamond%20St%2C%20New%20York%2C%20NY%2010001%2C%20USA!5e0!3m2!1sen!2sin!4v1613675611065!5m2!1sen!2sin"
            width="100%"
            height="450"
            frameBorder="0"
            style={{ border: 0 }}
            allowFullScreen=""
            aria-hidden="false"
            tabIndex="0"
          ></iframe>
        </div>
      </section>

      <section className="social-media">
        <h2>Follow Us</h2>
        <ul>
          <li>Facebook: @PurestDiamonds</li>
          <li>Instagram: @PurestDiamonds</li>
          <li>Twitter:  PurestDiamonds</li>
          <li>LinkedIn: PurestDiamonds</li>
        </ul>
      </section>
    </div>
  );
};

export default Contact;
