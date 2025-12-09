import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Grooming.css";

export default function Grooming() {
  const [showBooking, setShowBooking] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    pet: "",
    service: "",
    date: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Appointment booked for ${formData.name} with service: ${formData.service}`);
    setShowBooking(false);
    setFormData({ name: "", email: "", pet: "", service: "", date: "" });
  };

  return (
    <div className="grooming-page">

      {/* Intro Banner Section */}
      <section className="intro-banner">
        <h1>Pamper Your Pet With Professional Care</h1>
        <p>Stylish cuts, spa treatments, and wellness services for your furry friends.</p>
        <button className="btn-primary" onClick={() => setShowBooking(true)}>Book Now</button>
      </section>

      {/* Highlights Section */}
      <section className="highlights">
        <h2>Why Choose Our Grooming</h2>
        <div className="highlight-cards">
          <div className="highlight-card">
            <div className="icon">✂️</div>
            <h3>Expert Groomers</h3>
            <p>Certified professionals who care for your pet.</p>
          </div>
          <div className="highlight-card">
            <div className="icon">🛁</div>
            <h3>Relaxing Spa</h3>
            <p>Gentle, stress-free bath and pampering sessions.</p>
          </div>
          <div className="highlight-card">
            <div className="icon">🐾</div>
            <h3>Paw & Nail Care</h3>
            <p>Healthy nails and soft paws for happy pets.</p>
          </div>
          <div className="highlight-card">
            <div className="icon">❤️</div>
            <h3>Health & Safety</h3>
            <p>We ensure wellness and comfort during every session.</p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="grooming-gallery">
        <h2>Before & After Transformations</h2>
        <div className="gallery-grid">
          <div className="gallery-card">Before & After 1</div>
          <div className="gallery-card">Before & After 2</div>
          <div className="gallery-card">Before & After 3</div>
          <div className="gallery-card">Before & After 4</div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="grooming-packages">
        <h2>Our Packages</h2>
        <div className="packages-grid">
          <div className="package-card popular">
            <h3>Deluxe Groom</h3>
            <p>Bath, haircut, nails, ear cleaning, and coat treatment.</p>
            <span className="price">$60</span>
            <button className="btn-secondary" onClick={() => setShowBooking(true)}>Book Appointment</button>
          </div>
          <div className="package-card">
            <h3>Basic Groom</h3>
            <p>Bath, light haircut, and brushing for small to medium pets.</p>
            <span className="price">$35</span>
            <button className="btn-secondary" onClick={() => setShowBooking(true)}>Book Appointment</button>
          </div>
          <div className="package-card">
            <h3>Spa & Massage</h3>
            <p>Relaxing spa with skin & coat care, paw massage, and aroma therapy.</p>
            <span className="price">$50</span>
            <button className="btn-secondary" onClick={() => setShowBooking(true)}>Book Appointment</button>
          </div>
          <div className="package-card">
            <h3>Nail & Paw Care</h3>
            <p>Professional nail trimming and paw pad treatment.</p>
            <span className="price">$20</span>
            <button className="btn-secondary" onClick={() => setShowBooking(true)}>Book Appointment</button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="grooming-cta">
        <h2>Give Your Pet the Care They Deserve</h2>
        <button className="btn-primary" onClick={() => setShowBooking(true)}>Schedule Grooming Now</button>
      </section>

      {showBooking && (
        <div className="booking-modal">
          <div className="booking-content">
            <h2>Book an Appointment</h2>
            <form onSubmit={handleSubmit}>
              <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
              <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
              <input type="text" name="pet" placeholder="Pet Name & Type" value={formData.pet} onChange={handleChange} required />
              <select name="service" value={formData.service} onChange={handleChange} required>
                <option value="">Select Service</option>
                <option value="Deluxe Groom">Deluxe Groom</option>
                <option value="Basic Groom">Basic Groom</option>
                <option value="Spa & Massage">Spa & Massage</option>
                <option value="Nail & Paw Care">Nail & Paw Care</option>
              </select>
              <input type="date" name="date" value={formData.date} onChange={handleChange} required />
              <div className="modal-buttons">
                <button type="submit" className="btn-primary">Confirm Booking</button>
                <button type="button" className="btn-secondary" onClick={() => setShowBooking(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
