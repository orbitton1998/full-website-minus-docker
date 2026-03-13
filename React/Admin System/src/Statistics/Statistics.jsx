import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Statistics.css';

const StatisticsPage = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalVacations: 0,
    totalUsers: 0,
    totalLikes: 0,
    pastVacations: 0,
    ongoingVacations: 0,
    futureVacations: 0
  });
  const [likesByDestination, setLikesByDestination] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = 'http://127.0.0.1:8000';

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('adminToken');
      const headers = {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      };

      // Fetch all statistics in parallel
      const [usersRes, likesRes, vacationsRes, likesByDestRes] = await Promise.all([
        fetch(`${API_URL}/api/stats/users/`, { headers }),
        fetch(`${API_URL}/api/stats/likes/`, { headers }),
        fetch(`${API_URL}/api/stats/vacations/`, { headers }),
        fetch(`${API_URL}/api/stats/likes-by-destination/`, { headers })
      ]);

      // Check if all requests were successful
      if (!usersRes.ok || !likesRes.ok || !vacationsRes.ok || !likesByDestRes.ok) {
        throw new Error('Failed to fetch statistics');
      }

      const usersData = await usersRes.json();
      const likesData = await likesRes.json();
      const vacationsData = await vacationsRes.json();
      const likesByDestData = await likesByDestRes.json();

      // Calculate total vacations
      const totalVacations = 
        vacationsData.past_vacations + 
        vacationsData.on_going_vacations + 
        vacationsData.future_vacations;

      // Update state with real data
      setStats({
        totalVacations: totalVacations,
        totalUsers: usersData.total_users,
        totalLikes: likesData.total_likes,
        pastVacations: vacationsData.past_vacations,
        ongoingVacations: vacationsData.on_going_vacations,
        futureVacations: vacationsData.future_vacations
      });

      setLikesByDestination(likesByDestData);
      setIsLoading(false);

    } catch (error) {
      console.error('Error fetching statistics:', error);
      setError('Failed to load statistics. Please try again.');
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="statistics-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Loading Statistics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="statistics-page">
        <div className="error-container">
          <h2>⚠️ Error</h2>
          <p>{error}</p>
          <button onClick={fetchStatistics} className="retry-button">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="statistics-page">
      {/* Header */}
      <header className="stats-header">
        <div className="header-content">
          <button onClick={() => navigate('/')} className="back-button">
            ← Back
          </button>
          <h1 className="header-title">📊 Vacation Statistics</h1>
          <button onClick={fetchStatistics} className="refresh-button">
            🔄 Refresh
          </button>
        </div>
      </header>

      <div className="stats-container">
        {/* Main Stats Cards */}
        <div className="main-stats-grid">
          <div className="stat-card stat-card-blue">
            <div className="stat-icon">🏖️</div>
            <div className="stat-value">{stats.totalVacations}</div>
            <div className="stat-label">Total Vacations</div>
          </div>

          <div className="stat-card stat-card-purple">
            <div className="stat-icon">👥</div>
            <div className="stat-value">{stats.totalUsers}</div>
            <div className="stat-label">Total Users</div>
          </div>

          <div className="stat-card stat-card-pink">
            <div className="stat-icon">❤️</div>
            <div className="stat-value">{stats.totalLikes}</div>
            <div className="stat-label">Total Likes</div>
          </div>
        </div>

        {/* Vacation Timeline Section */}
        <div className="timeline-section">
          <h2 className="section-title">📅 Vacation Timeline</h2>
          
          <div className="timeline-cards">
            {/* Past Vacations */}
            <div className="timeline-card">
              <div className="timeline-header">
                <span className="timeline-label timeline-past">Past</span>
                <span className="timeline-emoji">📅</span>
              </div>
              <div className="timeline-value timeline-value-past">{stats.pastVacations}</div>
              <div className="progress-bar">
                <div 
                  className="progress-fill progress-past"
                  style={{ width: `${stats.totalVacations > 0 ? (stats.pastVacations / stats.totalVacations) * 100 : 0}%` }}
                ></div>
              </div>
            </div>

            {/* Ongoing Vacations */}
            <div className="timeline-card">
              <div className="timeline-header">
                <span className="timeline-label timeline-ongoing">Ongoing</span>
                <span className="timeline-emoji">🌴</span>
              </div>
              <div className="timeline-value timeline-value-ongoing">{stats.ongoingVacations}</div>
              <div className="progress-bar">
                <div 
                  className="progress-fill progress-ongoing"
                  style={{ width: `${stats.totalVacations > 0 ? (stats.ongoingVacations / stats.totalVacations) * 100 : 0}%` }}
                ></div>
              </div>
            </div>

            {/* Future Vacations */}
            <div className="timeline-card">
              <div className="timeline-header">
                <span className="timeline-label timeline-future">Upcoming</span>
                <span className="timeline-emoji">🎯</span>
              </div>
              <div className="timeline-value timeline-value-future">{stats.futureVacations}</div>
              <div className="progress-bar">
                <div 
                  className="progress-fill progress-future"
                  style={{ width: `${stats.totalVacations > 0 ? (stats.futureVacations / stats.totalVacations) * 100 : 0}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Bar Chart */}
          <div className="chart-container">
            <div className="bar-chart">
              <div className="bar-wrapper">
                <div 
                  className="bar bar-past"
                  style={{ height: `${stats.totalVacations > 0 ? (stats.pastVacations / stats.totalVacations) * 200 + 40 : 40}px` }}
                >
                  <span className="bar-value">{stats.pastVacations}</span>
                </div>
                <span className="bar-label">Past</span>
              </div>
              <div className="bar-wrapper">
                <div 
                  className="bar bar-ongoing"
                  style={{ height: `${stats.totalVacations > 0 ? (stats.ongoingVacations / stats.totalVacations) * 200 + 40 : 40}px` }}
                >
                  <span className="bar-value">{stats.ongoingVacations}</span>
                </div>
                <span className="bar-label">Ongoing</span>
              </div>
              <div className="bar-wrapper">
                <div 
                  className="bar bar-future"
                  style={{ height: `${stats.totalVacations > 0 ? (stats.futureVacations / stats.totalVacations) * 200 + 40 : 40}px` }}
                >
                  <span className="bar-value">{stats.futureVacations}</span>
                </div>
                <span className="bar-label">Future</span>
              </div>
            </div>
          </div>
        </div>

        {/* Likes by Destination Section */}
        <div className="likes-section">
          <h2 className="section-title">❤️ Likes by Destination</h2>
          
          {likesByDestination.length > 0 ? (
            <div className="likes-grid">
              {likesByDestination.map((item, index) => (
                <div key={index} className="like-card">
                  <div className="like-destination">
                    <span className="destination-icon">📍</span>
                    <span className="destination-name">{item.destination}</span>
                  </div>
                  <div className="like-count">
                    <span className="heart-icon">❤️</span>
                    <span className="count-value">{item.likes}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-data">
              <p>No likes data available</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatisticsPage;