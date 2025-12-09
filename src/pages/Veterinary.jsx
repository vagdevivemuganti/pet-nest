import React, { useState } from "react";
import "./Veterinary.css";

export default function Veterinary() {
  const [showBooking, setShowBooking] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your veterinary appointment has been booked successfully!");
    setShowBooking(false);
  };

  return (
    <div className="veterinary-page">
      {/* Floating Decorative Icons */}
      <div className="floating-icons">
        {[
          "💜", "💖", "🐾", "🐶", "🐱", "💗", "💞", "💟",
          "🩷", "🐕", "🐩", "🐾", "💝", "💜", "💓"
        ].map((icon, i) => (
          <span key={i} className={`icon-${i}`}>{icon}</span>
        ))}
      </div>

      {/* Banner */}
      <section className="vet-banner">
        <h1>Compassionate Veterinary Care for Every Pet</h1>
        <p>Trusted care, happy tails, and healthier lives — every single day.</p>
        <button className="btn-primary" onClick={() => setShowBooking(true)}>
          Book Appointment
        </button>
      </section>

      {/* Services */}
      <section className="vet-services">
        <h2>Our Veterinary Services</h2>
        <div className="services-grid">
          <div className="service-card">
            <div className="icon-circle">💉</div>
            <h3>Vaccinations</h3>
            <p>Essential shots to keep your furry friends safe & strong.</p>
          </div>
          <div className="service-card">
            <div className="icon-circle">🩺</div>
            <h3>Health Checkups</h3>
            <p>Routine exams and early detection for long-term wellness.</p>
          </div>
          <div className="service-card">
            <div className="icon-circle">🚑</div>
            <h3>Emergency Care</h3>
            <p>24/7 care and quick response when it matters most.</p>
          </div>
          <div className="service-card">
            <div className="icon-circle">🦴</div>
            <h3>Dental & Surgery</h3>
            <p>Safe dental and surgical services by our experienced team.</p>
          </div>
        </div>
      </section>

      {/* Vet Team */}
      <section className="vet-team">
        <h2>Meet Our Caring Veterinarians</h2>
        <div className="team-grid">
          <div className="team-card">
            <div className="team-photo">E</div>
            <h3>Dr. Emily Rose</h3>
            <p className="role">Chief Veterinary Surgeon</p>
            <p className="about">
              10+ years caring for pets with compassion and precision.
            </p>
          </div>
          <div className="team-card">
            <div className="team-photo">J</div>
            <h3>Dr. James K.</h3>
            <p className="role">Pet Surgery Expert</p>
            <p className="about">
              Skilled in advanced surgical care with gentle handling.
            </p>
          </div>
          <div className="team-card">
            <div className="team-photo">S</div>
            <h3>Dr. Sarah Lee</h3>
            <p className="role">Animal Wellness Specialist</p>
            <p className="about">
              Dedicated to improving pet happiness and mental health.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="vet-cta">
        <h2>Your Pet’s Health Is Our Top Priority</h2>
        <button className="btn-primary" onClick={() => setShowBooking(true)}>
          Schedule a Visit
        </button>
      </section>

      {/* Booking Modal */}
      {showBooking && (
        <div className="booking-modal">
          <div className="booking-content">
            <h2>Book Veterinary Appointment</h2>
            <form onSubmit={handleSubmit}>
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Email Address" required />
              <input type="text" placeholder="Pet’s Name" required />
              <select required>
                <option value="">Select Service</option>
                <option value="vaccination">Vaccination</option>
                <option value="checkup">Check-up</option>
                <option value="surgery">Surgery</option>
                <option value="emergency">Emergency</option>
              </select>
              <input type="date" required />
              <button type="submit" className="btn-primary">
                Confirm Booking
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setShowBooking(false)}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
