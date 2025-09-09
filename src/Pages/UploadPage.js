import React, { useState } from 'react';
import { uploadSong } from '../services/api';
import { useAuth } from '../context/AuthContext';

const UploadPage = () => {
  const [formData, setFormData] = useState({
    title: '',
    artist_name: '',
    audio_file: null,
    competition: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const { currentUser } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData(prev => ({ ...prev, audio_file: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('artist_name', formData.artist_name);
      data.append('audio_file', formData.audio_file);
      if (formData.competition) {
        data.append('competition', formData.competition);
      }
      
      await uploadSong(data);
      setSuccess(true);
      setFormData({
        title: '',
        artist_name: '',
        audio_file: null,
        competition: ''
      });
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to upload song. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Upload Song</h1>
      
      {success ? (
        <div style={styles.successMessage}>
          <h3>Song uploaded successfully!</h3>
          <p>Your song is now available for others to listen to.</p>
          <button 
            onClick={() => setSuccess(false)}
            style={styles.uploadAnother}
          >
            Upload Another Song
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={styles.form}>
          {error && <p style={styles.error}>{error}</p>}
          
          <div style={styles.formGroup}>
            <label style={styles.label}>Song Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>Artist Name</label>
            <input
              type="text"
              name="artist_name"
              value={formData.artist_name}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>Competition (optional)</label>
            <input
              type="number"
              name="competition"
              value={formData.competition}
              onChange={handleChange}
              style={styles.input}
              placeholder="Competition ID"
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>Audio File (MP3)</label>
            <input
              type="file"
              name="audio_file"
              onChange={handleFileChange}
              style={styles.fileInput}
              accept="audio/mp3"
              required
            />
          </div>
          
          <div style={styles.uploadInfo}>
            <p>Uploading as: <strong>{currentUser?.email}</strong></p>
          </div>
          
          <button 
            type="submit" 
            style={styles.submitButton}
            disabled={loading}
          >
            {loading ? 'Uploading...' : 'Upload Song'}
          </button>
        </form>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '24px',
    maxWidth: '600px',
    margin: '0 auto'
  },
  title: {
    marginBottom: '24px',
    color: '#2d3748'
  },
  form: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '24px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
  },
  formGroup: {
    marginBottom: '20px'
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '500'
  },
  input: {
    width: '100%',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '16px'
  },
  fileInput: {
    width: '100%',
    padding: '10px 0'
  },
  uploadInfo: {
    backgroundColor: '#f0fff4',
    padding: '12px',
    borderRadius: '6px',
    marginBottom: '20px',
    borderLeft: '4px solid #48bb78'
  },
  submitButton: {
    backgroundColor: '#3182ce',
    color: 'white',
    padding: '12px 24px',
    border: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    width: '100%'
  },
  error: {
    color: '#e53e3e',
    padding: '10px',
    backgroundColor: '#fff5f5',
    borderRadius: '4px',
    marginBottom: '20px',
    textAlign: 'center'
  },
  successMessage: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '24px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    textAlign: 'center'
  },
  uploadAnother: {
    backgroundColor: '#3182ce',
    color: 'white',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '4px',
    marginTop: '20px',
    cursor: 'pointer'
  }
};

export default UploadPage;