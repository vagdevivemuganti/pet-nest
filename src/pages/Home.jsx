import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const heroStyle = {
    backgroundImage: `url(${process.env.PUBLIC_URL}/images/pups.jpg)`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  };

  return (
    <div className="home-page">

      {/* Hero Section */}
  <section className="hero" style={heroStyle}>
        <div className="hero-content">
          <h1>Professional Pet Grooming for Happy Pets</h1>
          <p>Gentle care, stylish cuts, and wellness services for your furry friends.</p>
          <Link to="/grooming" className="btn-primary">Book an Appointment</Link>
        </div>
      </section>

      {/* Services Section */}
      <section className="services">
        <h2>Our Services</h2>
        <div className="services-grid">
          <div className="service-card">
            <span className="emoji">✂️</span>
            <h3>Haircuts & Grooming</h3>
            <p>Expert grooming to keep your pet stylish and clean.</p>
          </div>
          <div className="service-card">
            <span className="emoji">🧼</span>
            <h3>Bath & Spa</h3>
            <p>Relaxing spa treatments with safe and gentle products.</p>
          </div>
          <div className="service-card">
            <span className="emoji">💅</span>
            <h3>Nail & Paw Care</h3>
            <p>Proper nail trimming and paw care for happy paws.</p>
          </div>
          <div className="service-card">
            <span className="emoji">❤️</span>
            <h3>Health Checks</h3>
            <p>Basic wellness checks to ensure your pet is healthy.</p>
          </div>
        </div>
      </section>
{/* About Section */}
<section className="about">
  <div className="about-symbols">
    <span className="symbol">🐾</span>
    <span className="symbol">✨</span>
    <span className="symbol">🦴</span>
    <span className="symbol">💖</span>
    <span className="symbol">⭐</span>
  </div>

  <h2>Why Choose Us</h2>
  <p>
    Trusted by pet owners since 2020, we offer gentle, professional grooming
    services in a stress-free environment.
  </p>
  <ul>
    <li>Certified and experienced groomers</li>
    <li>Safe and gentle products</li>
    <li>Stress-free environment for pets</li>
    <li>Affordable pricing and packages</li>
  </ul>
</section>


      {/* Testimonials Section */}
      <section className="testimonials">
        <h2>What Our Clients Say</h2>
        <div className="testimonial-cards">
          <div className="testimonial-card">
            <p>"My dog loves coming here — the staff is amazing!"</p>
            <h4>- Sarah M.</h4>
          </div>
          <div className="testimonial-card">
            <p>"Professional and caring groomers. Highly recommend!"</p>
            <h4>- James K.</h4>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Ready to pamper your pet?</h2>
        <Link to="/grooming" className="btn-primary">Schedule Appointment</Link>
      </section>

    </div>
  );
}
