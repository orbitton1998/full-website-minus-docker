import React, { useEffect, useState } from 'react';
import './AddVacation.css';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';



function AddVacation(){
  const [formData, setFormData] = useState({
    description: '',
    start_date: '',
    end_date: '',
    price: '',
    country_id: ''
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate(); 
  const {user} = useAuth() ;
  const [allCountries , setAllCountries] = useState([]); 
  const API_URL = 'http://localhost:5000';
  const isAdmin = user?.role_id===1 ;

   useEffect(()=>{
    if (!user || user.role_id !== 1){
        navigate('/main');
    }
   },[user , navigate]);


  useEffect(() =>{
    fetchCountries();
  } , []);

 // Fetch vacations and user likes
const fetchCountries = async () => {
  try {
// Fetch all countries once
    const countriesResponse = await fetch(`${API_URL}/countries`);
    const countriesData = await countriesResponse.json();

    setAllCountries(countriesData);
  } catch (error) {
    console.error('Error fetching Countries:', error);
  } finally {
    setIsLoading(false);
  }
};


  const validateForm = () => {
    const newErrors = {};

    if(!user|| user.role_id !==1) {
        return false ;
    }

    if (!formData.country_id) {
    newErrors.country_id = 'Please select a country';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length < 20) {
      newErrors.description = 'Description must be at least 20 characters';
    }

    if (!formData.start_date) {
      newErrors.start_date = 'Start date is required';
    }

    if (!formData.end_date) {
      newErrors.end_date = 'End date is required';
    }

    if (formData.start_date && formData.end_date) {
      if (new Date(formData.start_date) >= new Date(formData.end_date)) {
        newErrors.end_date = 'End date must be after start date';
      }
    }

    if (formData.start_date && formData.end_date) {
      if (new Date(formData.start_date) <= new Date().toLocaleDateString('en-GB')) {
        newErrors.start_date = 'Start date must be after todays date';
      }
    }

    if (!formData.price) {
      newErrors.price = 'Price is required';
    } else if (formData.price <= 0 || formData.price > 10000) {
      newErrors.price = 'Price must between 0 and 10,000';
    }

    if (!imageFile) {
      newErrors.image_file = 'Please select an image';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    setSuccessMessage('');
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    
    if (file) {
      // Validate file type
      if (!['image/jpeg', 'image/jpg', 'image/png'].includes(file.type)) {
        setErrors(prev => ({
          ...prev,
          image_file: 'Only JPG, JPEG, and PNG files are allowed'
        }));
        return;
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({
          ...prev,
          image_file: 'Image size must be less than 5MB'
        }));
        return;
      }
      
      setImageFile(file);
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
      
      // Clear error
      setErrors(prev => ({
        ...prev,
        image_file: ''
      }));
    }
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  setIsLoading(true);

  let uploadedFilename = null; // Track uploaded filename

  try {
    // Step 1: Upload image first
    const imageFormData = new FormData();
    imageFormData.append('image', imageFile);

    const imageResponse = await fetch(`${API_URL}/vacations/upload-image`, {
      method: 'POST',
      body: imageFormData
    });

    if (!imageResponse.ok) {
      const imageError = await imageResponse.json();
      setErrors({ image_file: imageError.error });
      setIsLoading(false);
      return;
    }

    const imageData = await imageResponse.json();
    uploadedFilename = imageData.filename; // Store the filename

    console.log('Image uploaded:', uploadedFilename);

    // Step 2: Format dates as DD/MM/YYYY
    const formatDate = (dateStr) => {
      const date = new Date(dateStr);
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = date.getFullYear();
      return `${day}/${month}/${year}`;
    };

    // Step 3: Create vacation data object
    const vacationData = {
      country_id: parseInt(formData.country_id),
      vacation_description: formData.description.trim(),
      starting_date: formatDate(formData.start_date),
      ending_date: formatDate(formData.end_date),
      price: parseFloat(formData.price),
      name_of_picture_file: uploadedFilename
    };

    console.log('Creating vacation with:', vacationData);

    // Step 4: Send to backend as JSON
    const response = await fetch(`${API_URL}/vacations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(vacationData)
    });

    const data = await response.json();

    if (response.ok) {
      setSuccessMessage('Vacation added successfully! Redirecting...');
      
      // Clear form
      setFormData({
        description: '',
        start_date: '',
        end_date: '',
        price: '',
        country_id: ''
      });
      setImageFile(null);
      setImagePreview('');
      setErrors({});
      
      // Redirect after 1.5 seconds
      setTimeout(() => {
        console.log('Vacation added:', data);
        navigate('/main');
      }, 1500);
    } else {
      // Vacation creation failed - DELETE the uploaded image
      if (uploadedFilename) {
        try {
          await fetch(`${API_URL}/vacations/delete-image/${uploadedFilename}`, {
            method: 'DELETE'
          });
          console.log('Deleted uploaded image due to vacation creation failure');
        } catch (deleteError) {
          console.error('Failed to delete uploaded image:', deleteError);
        }
      }
      
      if (data.error) {
        setErrors({ country_id: data.error });
      }
    }
  } catch (error) {
    // If there's an error and image was uploaded, delete it
    if (uploadedFilename) {
      try {
        await fetch(`${API_URL}/vacations/delete-image/${uploadedFilename}`, {
          method: 'DELETE'
        });
        console.log('Deleted uploaded image due to error');
      } catch (deleteError) {
        console.error('Failed to delete uploaded image:', deleteError);
      }
    }
    
    setErrors({ 
      country_id: 'Connection error. Please check if the server is running.' 
    });
    console.error('Error:', error);
  } finally {
    setIsLoading(false);
  }
};
  const handleCancel = () => {
    navigate('/main');
  };

  if (!user) {
  return (
    <div className="loading-container">
      <div className="loading-spinner"></div>
      <p>Loading...</p>
    </div>
  );
}

// Check if user is not admin
if (user.role_id !== 1) {
  return (
    <div className="add-vacation-page">
      <div className="add-vacation-container">
        <h2>Access Denied</h2>
        <p>You do not have permission to access this page.</p>
        <button onClick={() => navigate('/main')} className="cancel-button">
          Go Back
        </button>
      </div>
    </div>
  );
}



  return (
    <div className="add-vacation-page">
      <div className="add-vacation-container">
        <h2>Add New Vacation</h2>

        {successMessage && (
          <div className="success-message">
            {successMessage}
          </div>
        )}

        <div className="add-vacation-form">
          <div className="form-group">
            <label htmlFor="destination">Select Country *</label>
            
            <select
              id="country_id"
              name="country_id"
              value={formData.country_id}
              onChange={handleChange}
              className={errors.country_id ? 'error' : ''}>
                <option value=''>
                    -- select a country --
                </option>

                {allCountries.map((country) => (
                    <option key={country.country_id} value={country.country_id}>
                        {country.country_name}
                    </option>
                ))}
            </select>
            {errors.country_id && (
              <span className="error-message">{errors.country_id}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the vacation destination..."
              rows="5"
              className={errors.description ? 'error' : ''}
            />
            {errors.description && (
              <span className="error-message">{errors.description}</span>
            )}
          </div>

          <div className="form-row-two">
            <div className="form-group">
              <label htmlFor="start_date">Start Date *</label>
              <input
                type="date"
                id="start_date"
                name="start_date"
                value={formData.start_date}
                onChange={handleChange}
                className={errors.start_date ? 'error' : ''}
              />
              {errors.start_date && (
                <span className="error-message">{errors.start_date}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="end_date">End Date *</label>
              <input
                type="date"
                id="end_date"
                name="end_date"
                value={formData.end_date}
                onChange={handleChange}
                className={errors.end_date ? 'error' : ''}
              />
              {errors.end_date && (
                <span className="error-message">{errors.end_date}</span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="price">Price (USD) *</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="e.g., 1299"
              min="0"
              step="0.01"
              className={errors.price ? 'error' : ''}
            />
            {errors.price && (
              <span className="error-message">{errors.price}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="image_file">Vacation Image *</label>
            <input
              type="file"
              id="image_file"
              name="image_file"
              accept="image/jpeg,image/jpg,image/png"
              onChange={handleImageChange}
              className={errors.image_file ? 'error' : ''}
            />
            {errors.image_file && (
              <span className="error-message">{errors.image_file}</span>
            )}
            {imageFile && (
              <div className="file-info">
                ✅ Selected: {imageFile.name} ({(imageFile.size / 1024).toFixed(2)} KB)
              </div>
            )}
            {imagePreview && (
              <div className="image-preview">
                <img 
                  src={imagePreview} 
                  alt="Preview"
                />
              </div>
            )}
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={handleCancel}
              className="cancel-button"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="submit-button"
            >
              {isLoading ? 'Adding Vacation...' : 'Add Vacation'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddVacation;