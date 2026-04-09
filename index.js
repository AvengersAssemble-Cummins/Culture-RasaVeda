import React from "react";
import { Link } from "react-router-dom";
import "./styles.css";
import { history } from "../../data/history"; // Importing your existing history array

export default function FoodTimeline() {
  /* Requirement 1: Data with year, era, dish, description
    (Using your history.js data - ensure it has these fields)
  */

  return (
    <div className="feature-page">
      <Link to="/" className="page-back">← Back</Link>
      <h1>Historical Food Timeline</h1>

      {/* STEP 2: Render a horizontal scrollable container */}
      <div className="timeline-wrapper">
        <div className="timeline-line"></div> {/* The connector line */}
        
        <div className="timeline-container">
          {history.map((item, index) => (
            /* STEP 3: Render timeline nodes */
            <div key={index} className="timeline-node">
              <div className="node-dot"></div>
              
              <div className="node-content">
                <span className="node-year">{item.year}</span>
                <h3 className="node-era">{item.era || "Historical Era"}</h3>
                <div className="node-dish-icon">
                  {/* If dish is just text, we show it; if you have an emoji use that */}
                  {item.dish ? "🍲" : "🏺"} 
                </div>
                <h4 className="node-dish-name">{item.dish}</h4>
                <p className="node-desc">{item.description || item.event}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mobile-hint">Swipe horizontally to explore →</div>
    </div>
  );
}