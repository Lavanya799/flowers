import React from 'react'
import "./contact.css"
const Contact = () => {
  return (
     <div className="contact-container">
      <h1 className="contact-title">Contact Us</h1>
      <p className="contact-subtitle">
        We’re happy to help you with flowers & orders 💐
      </p>

      <div className="contact-content">
        <div className="contact-info">
          <h3>Flower Shop</h3>
          <p>
            📍 123 Blossom Street, Rose City <br />
            📞 +91 98765 43210 <br />
            ✉️ flowershop@email.com <br />
            <br />
            Open: Mon – Sun (9 AM – 9 PM)
          </p>
        </div>

        <div className="contact-form">
          <h3>Send a Message</h3>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>
          <button>Send Message</button>
        </div>
      </div>
    </div>
  )
}

export default Contact