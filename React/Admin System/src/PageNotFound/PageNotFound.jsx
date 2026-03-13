import React from 'react';
import { useNavigate } from 'react-router-dom';
import './PageNotFound.css';

const PageNotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="page-not-found">
      <div className="container">
        {/* Airplane illustration */}
        <div className="illustration">
          {/* Clouds */}
          <div className="cloud cloud-1">
            <svg width="80" height="40" viewBox="0 0 80 40" fill="none">
              <ellipse cx="20" cy="25" rx="15" ry="12" fill="#E0E7FF" opacity="0.6"/>
              <ellipse cx="40" cy="20" rx="20" ry="15" fill="#E0E7FF" opacity="0.6"/>
              <ellipse cx="60" cy="25" rx="15" ry="12" fill="#E0E7FF" opacity="0.6"/>
            </svg>
          </div>
          
          <div className="cloud cloud-2">
            <svg width="60" height="30" viewBox="0 0 60 30" fill="none">
              <ellipse cx="15" cy="18" rx="12" ry="10" fill="#E0E7FF" opacity="0.6"/>
              <ellipse cx="30" cy="15" rx="15" ry="12" fill="#E0E7FF" opacity="0.6"/>
              <ellipse cx="45" cy="18" rx="12" ry="10" fill="#E0E7FF" opacity="0.6"/>
            </svg>
          </div>

          {/* Lost Airplane */}
          <div className="airplane">
            <svg width="200" height="200" viewBox="0 0 200 200" fill="none" className="airplane-svg">
              {/* Airplane body */}
              <path d="M100 60 L100 140" stroke="#06007e" strokeWidth="18" strokeLinecap="round"/>
              
              {/* Wings */}
              <path d="M40 100 L160 100" stroke="#06007e" strokeWidth="8" strokeLinecap="round"/>
              <path d="M70 130 L130 130" stroke="#06007e" strokeWidth="6" strokeLinecap="round"/>
              
              {/* Tail */}
              <path d="M80 60 L100 60 L120 60" stroke="#06007e" strokeWidth="8" strokeLinecap="round"/>
              <path d="M85 45 L100 60 L115 45" stroke="#06007e" strokeWidth="6" strokeLinecap="round"/>
              
              {/* Nose */}
              <circle cx="100" cy="140" r="8" fill="#817ce2"/>
              
              {/* Windows */}
              <circle cx="100" cy="80" r="4" fill="#f9f8fc"/>
              <circle cx="100" cy="95" r="4" fill="#f9f8fc"/>
              <circle cx="100" cy="110" r="4" fill="#f9f8fc"/>
              
              {/* Propeller (animated) */}
              <g className="propeller">
                <line x1="100" y1="133" x2="100" y2="147" stroke="#0206ee" strokeWidth="3"/>
                <line x1="93" y1="140" x2="107" y2="140" stroke="#0004ff" strokeWidth="3"/>
              </g>
              
              {/* Question marks floating around */}
              <text x="140" y="80" fill="#fcfcfc" fontSize="24" className="question-mark qm-1">?</text>
              <text x="50" y="120" fill="#fcfcfc" fontSize="20" className="question-mark qm-2">?</text>
              <text x="145" y="135" fill="#fcfcfc" fontSize="18" className="question-mark qm-3">?</text>
            </svg>
          </div>
        </div>

        {/* 404 Text */}
        <h1 className="error-code">Error 404</h1>
        
        {/* Message */}
        <h2 className="error-title">
          Oops! The page Not Found
        </h2>
        <p className="error-message">
          Looks like this Page doesn't exist!
        </p>

        {/* Button */}
        <div className="button-container">
          <button
            onClick={() => navigate('/')}
            className="home-button"
          >
            Back Home ✈️
          </button>
        </div>

        {/* Fun fact */}
        <p className="fun-fact">
          "Not all who wander are lost... but this page definitely is! ✈️"
        </p>
      </div>
    </div>
  );
};

export default PageNotFound;