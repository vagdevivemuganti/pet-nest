import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import membersData from "../data/members.json"; 
import "./Community.css";

export default function Community() {
  const [members, setMembers] = useState([]);
  const [joined, setJoined] = useState(false);
  const [liked, setLiked] = useState({}); 

  useEffect(() => {
    setMembers(membersData);
  }, []);

  const handleJoin = () => {
    setJoined(true);
    setTimeout(() => setJoined(false), 3000);
  };

  const toggleLike = (id) => {
    setLiked({ ...liked, [id]: !liked[id] });
  };

  return (
    <div className="community-page">

      {/* Intro Banner */}
      <section className="community-banner">
        <h1>Join Our Pet Lovers Community</h1>
        <p>Connect, share, and celebrate moments with fellow pet lovers.</p>
        <button className="btn-primary" onClick={handleJoin}>Join Now</button>
        {joined && <div className="subscribe-notification">Welcome to the community!</div>}
      </section>

    
      <section className="community-features">
        <h2>What We Offer</h2>
        <div className="features-grid">
          <div className="feature-card" title="Fun events and contests!">🎉 Events</div>
          <div className="feature-card" title="Meet other pet lovers nearby!">🐾 Meetups</div>
          <div className="feature-card" title="Ask questions and discuss topics!">💬 Forums</div>
          <div className="feature-card" title="Tips for happy and healthy pets!">📚 Tips & Tricks</div>
        </div>
      </section>

      
      <section className="member-spotlights">
        <h2>Member Spotlights</h2>
        <div className="spotlight-cards">
          {members.map((member) => (
            <div key={member.id} className="spotlight-card">
              <div className="pet-photo">
                <img src={member.image} alt={member.petName} />
              </div>
              <h3>{member.name} & {member.petName}</h3>
              <p>{member.description}</p>
              <button 
                className={`like-btn ${liked[member.id] ? "liked" : ""}`} 
                onClick={() => toggleLike(member.id)}>
                {liked[member.id] ? "❤️ Liked" : "🤍 Like"}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="community-cta">
        <h2>Be Part of Our Growing Community</h2>
        <button className="btn-primary" onClick={handleJoin}>Join Today</button>
        {joined && <div className="subscribe-notification">Welcome to the community!</div>}
      </section>

    </div>
  );
}

