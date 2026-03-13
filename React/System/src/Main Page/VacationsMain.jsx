import React, { useState, useEffect } from 'react';
import './VacationsMain.css'
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Vacations(){
  const [userRole, setUserRole] = useState('user');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingVacation, setEditingVacation] = useState(null);
  const [vacations, setVacations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterOption, setFilterOption] = useState('all'); 
  const [allCountries, setAllCountries] = useState([]); 
  const navigate = useNavigate();
  const { user, logout, token , loading : authLoading} = useAuth();

  const API_URL = 'http://localhost:5000';

  const isAdmin = user?.role_id === 1 ;

const parseDate = (dateStr) => {
  if (!dateStr) return new Date();
  
  // Check if format is DD-MM-YYYY
  if (dateStr.includes('-') && dateStr.split('-')[0].length <= 2) {
    const [day, month, year] = dateStr.split('-');
    return new Date(year, month - 1, day);
  }
  
  // Otherwise assume YYYY-MM-DD format
  return new Date(dateStr);
};
useEffect(() => {
  // Wait for auth to finish loading
  if (authLoading) {
    console.log("Auth still loading...");
    return;
  }

  // Redirect if not authenticated
  if (!user || !token) {
    console.log("No user found, redirecting to login");
    navigate('/login');
    return;
  }

  // User is loaded and authenticated - fetch data
  console.log("Fetching vacations for user:", user.user_id);
  fetchVacationsAndLikes();
}, [authLoading, user, token]);



  // Fetch vacations and likes on component mount
  useEffect(() => {
    fetchVacationsAndLikes();
  }, []);



  // Fetch vacations and user likes
const fetchVacationsAndLikes = async () => {
  try {
    // Fetch all vacations
    const vacationsResponse = await fetch(`${API_URL}/vacations`);
    const vacationsData = await vacationsResponse.json();
    console.log(vacationsData)

    // Fetch all countries once
    const countriesResponse = await fetch(`${API_URL}/countries`);
    const countriesData = await countriesResponse.json();

   // Store countries for the edit modal
    setAllCountries(countriesData); 
    
    // Create a map for quick country lookup
    const countriesMap = {};
    countriesData.forEach(country => {
      countriesMap[country.country_id] = country.country_name;
    });

    // Fetch user's likes
    const likesResponse = await fetch(`${API_URL}/likes/${user.user_id}/u`);
    let userLikes = [];
    
    if (likesResponse.ok) {
      userLikes = await likesResponse.json();
    }

    const likedVacationIds = userLikes.map(like => like.vacation_id);

    // Fetch likes count for each vacation and add metadata
    const vacationsWithLikes = await Promise.all(
      vacationsData.map(async (vacation) => {
        // Fetch likes count for this vacation
        const likesCountResponse = await fetch(`${API_URL}/likes/${vacation.vacation_id}/v`);
        let likesCount = 0;
        console.log(vacation)
        
        if (likesCountResponse.ok) {
          const likesData = await likesCountResponse.json();
          likesCount = likesData.length;
        }

        return {
            ...vacation,
            isLiked: likedVacationIds.includes(vacation.vacation_id),
            likes: likesCount,
            description: vacation.vacation_description,
            start_date: vacation.starting_date,
            end_date: vacation.ending_date,
            image_url: `${API_URL}/images/${vacation.name_of_picture_file}`,
            destination: `${countriesMap[vacation.country_id] || 'Unknown'} - ${vacation.name_of_picture_file.split('.')[0]}`
            };
      })
    );

    setVacations(vacationsWithLikes);
  } catch (error) {
    console.error('Error fetching vacations:', error);
  } finally {
    setIsLoading(false);
  }
};

  // Filter and sort vacations
  const getFilteredVacations = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let filtered = [...vacations];

    // Apply filters
    switch(filterOption) {
      case 'liked':
        filtered = filtered.filter(v => v.isLiked);
        break;
      case 'upcoming':
        filtered = filtered.filter(v => new Date(v.start_date) > today);
        break;
      case 'active':
        filtered = filtered.filter(v => {
          const start = new Date(v.start_date);
          const end = new Date(v.end_date);
          return start <= today && end >= today;
        });
        break;
      case 'all':
      default:
        // No filtering
        break;
    }

    // Always sort by starting date ASC
  // Sort by starting date ASC
filtered.sort((a, b) => {
  const dateA = parseDate(a.start_date);
  const dateB = parseDate(b.start_date);
  
  // If dates are the same, maintain original order by vacation_id
  if (dateA.getTime() === dateB.getTime()) {
    return a.vacation_id - b.vacation_id;
  }
  
    return dateA - dateB;
    });

return filtered;
  };

  // Like/Unlike vacation
  const handleLike = async (vacationId, isLiked) => {
    try {
      if (isLiked) {
        // Unlike - DELETE /likes/{user_id}/{vacation_id}
        const response = await fetch(`${API_URL}/likes/${user.user_id}/${vacationId}`, {
          method: 'DELETE'
        });

        if (response.ok) {
          // Update local state
          setVacations(vacations.map(v => 
            v.vacation_id === vacationId 
              ? { ...v, isLiked: false, likes: v.likes - 1 }
              : v
          ));
        }
      } else {
        // Like - POST /likes
        const response = await fetch(`${API_URL}/likes`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            user_id: user.user_id,
            vacation_id: vacationId
          })
        });

        if (response.ok) {
          // Update local state
          setVacations(vacations.map(v => 
            v.vacation_id === vacationId 
              ? { ...v, isLiked: true, likes: v.likes + 1 }
              : v
          ));
        }
      }
    } catch (error) {
      console.error('Error toggling like:', error);
    }
  };

  // Delete vacation (admin only)
  const handleDelete = async (vacationId) => {
    if (!window.confirm('Are you sure you want to delete this vacation?')) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/vacations/${vacationId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setVacations(vacations.filter(v => v.vacation_id !== vacationId));
        
      } else {
        alert('Failed to delete vacation');
      }
    } catch (error) {
      console.error('Error deleting vacation:', error);
      alert('Error deleting vacation');
    }
  };

  // Open edit modal
const handleEdit = (vacation) => {
  const formatDateForInput = (dateStr) => {
    if (!dateStr) return '';
    
    // Check if already in YYYY-MM-DD format
    if (dateStr.includes('-') && dateStr.split('-')[0].length === 4) {
      return dateStr; // Already in correct format
    }
    
    // Convert DD-MM-YYYY to YYYY-MM-DD
    const parts = dateStr.split('-');
    if (parts.length !== 3) {
      console.error('Invalid date format:', dateStr);
      return '';
    }
    
    const [day, month, year] = parts;
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  };

  console.log("Editing vacation:", vacation); // Debug

  setEditingVacation({
    vacation_id: vacation.vacation_id,
    country_id: vacation.country_id,
    description: vacation.description,
    start_date: formatDateForInput(vacation.start_date),
    end_date: formatDateForInput(vacation.end_date),
    price: vacation.price
  });
  setIsEditModalOpen(true);
};

// Update vacation
const handleUpdate = async () => {
  try {
    // Format dates for backend (DD/MM/YYYY)
    const formatDateForBackend = (dateStr) => {
      // dateStr is in YYYY-MM-DD format from input
      const [year, month, day] = dateStr.split('-');
      return `${day}/${month}/${year}`;
    };

    const response = await fetch(`${API_URL}/vacations/${editingVacation.vacation_id}`, {  
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        country_id: editingVacation.country_id,
        vacation_description: editingVacation.description,
        starting_date: formatDateForBackend(editingVacation.start_date),
        ending_date: formatDateForBackend(editingVacation.end_date),
        price: parseInt(editingVacation.price)
      })
    });

    if (response.ok) {
      // Always re-fetch to keep data fresh and sorted
      await fetchVacationsAndLikes();
      setIsEditModalOpen(false);
      setEditingVacation(null);
    } else {
      const error = await response.json();
      alert(error.error || 'Failed to update vacation');
    }
  } catch (error) {
    console.error('Error updating vacation:', error);
    alert('Error updating vacation');
  }
};

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading vacations...</p>
      </div>
    );
  }

  const filteredVacations = getFilteredVacations();

  return (
    <div className="vacations-page">
      <div className="vacations-header">
        <div className="user-info">
          <h1>Welcome {user?.first_name} {user?.last_name}</h1>
          <p className='role-text'>Role: {isAdmin? 'Admin': 'user'}</p>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>

        <div className="header-controls">
            {isAdmin&&(
                  <button onClick={() => navigate('/add')} className="add-btn">
                ➕ Add Vacation 
              </button>
            )}
          </div>
        </div>
         
            
      {/* Show count of filtered results */}
      <div className="results-info">
        Showing {filteredVacations.length} vacation{filteredVacations.length !== 1 ? 's' : ''}
        {filterOption !== 'all' && <span> (filtered by: {filterOption})</span>}
      </div>

      <div className="vacations-grid">
        {filteredVacations.length === 0 ? (
          <div className="no-vacations">
            <p>No vacations found matching your filters.</p>
          </div>
        ) : (
          filteredVacations.map((vacation) => (
            <div key={vacation.vacation_id} className="vacation-card">
              <div className="vacation-image">
                <img 
                  src={vacation.image_url || 'https://via.placeholder.com/400x250?text=No+Image'} 
                  alt={vacation.destination}
                  onError={(e) => e.target.src = 'https://via.placeholder.com/400x250?text=No+Image'}
                />
                
                {isAdmin && (
                  <div className="admin-overlay-buttons">
                    <button 
                      className="overlay-edit-btn"
                      onClick={() => handleEdit(vacation)}
                    >
                      ✏️ Edit
                    </button>
                    <button 
                      className="overlay-delete-btn"
                      onClick={() => handleDelete(vacation.vacation_id)}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                )}

                {!isAdmin && (
                  <button 
                    className={`like-btn-overlay ${vacation.isLiked ? 'liked' : ''}`}
                    onClick={() => handleLike(vacation.vacation_id, vacation.isLiked)}
                  >
                    {vacation.isLiked ? '❤️' : '🤍'}
                  </button>
                )}

                <div className="destination-overlay">
                  <h3>{vacation.destination}</h3>
                </div>
              </div>

              <div className="vacation-content">
                <div className="date-likes-row">
                  <div className="date-range">
                    📅 {parseDate(vacation.starting_date).toLocaleDateString('en-GB', { 
                      day: '2-digit', 
                      month: '2-digit', 
                      year: 'numeric' 
                    })} - {parseDate(vacation.ending_date).toLocaleDateString('en-GB', { 
                      day: '2-digit', 
                      month: '2-digit', 
                      year: 'numeric' 
                    })}
                  </div>
                  {!isAdmin && (
                    <div className="likes-count">
                      ❤️ {vacation.likes || 0}
                    </div>
                  )}
                </div>
                
                <p className="description">{vacation.description}</p>
                
                <button className="price-btn">
                  ${vacation.price}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Edit Modal */}
      {isEditModalOpen && editingVacation && (
        <div className="modal-overlay" onClick={() => setIsEditModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Edit Vacation</h2>
            
            <div className="form-group">
            <label>Country</label>
            <select
                value={editingVacation.country_id}
                onChange={(e) => setEditingVacation({
                ...editingVacation,
                country_id: parseInt(e.target.value)
                })}
            >
                <option value="">-- Select a Country --</option>
                {allCountries.map((country) => (
                <option key={country.country_id} value={country.country_id}>
                    {country.country_name}
                </option>
                ))}
            </select>
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                value={editingVacation.description}
                onChange={(e) => setEditingVacation({
                  ...editingVacation,
                  description: e.target.value
                })}
                rows="4"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Start Date</label>
                <input
                  type="date"
                  value={editingVacation.start_date}
                  onChange={(e) => setEditingVacation({
                    ...editingVacation,
                    start_date: e.target.value
                  })}
                />
              </div>

              <div className="form-group">
                <label>End Date</label>
                <input
                  type="date"
                  value={editingVacation.end_date}
                  onChange={(e) => setEditingVacation({
                    ...editingVacation,
                    end_date: e.target.value
                  })}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Price ($)</label>
              <input
                type="number"
                value={editingVacation.price}
                onChange={(e) => setEditingVacation({
                  ...editingVacation,
                  price: parseInt(e.target.value)
                })}
              />
            </div>

            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setIsEditModalOpen(false)}>
                Cancel
              </button>
              <button className="save-btn" onClick={handleUpdate}>
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Vacations;