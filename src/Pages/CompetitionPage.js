import React, { useState, useEffect } from 'react';
import { 
  createCompetition, 
  getAllCompetitions, 
  deleteCompetition 
} from '../services/api';

const CompetitionPage = () => {
  const [competitions, setCompetitions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newCompetition, setNewCompetition] = useState({
    name: '',
    submission_start: '',
    submission_end: '',
    evaluation_end: ''
  });

  useEffect(() => {
    const fetchCompetitions = async () => {
      try {
        setLoading(true);
        const response = await getAllCompetitions();
        // Ensure we get the data array from the response
        setCompetitions(response.data || []);
        setError('');
      } catch (error) {
        console.error('Failed to fetch competitions:', error);
        setError('Failed to load competitions. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchCompetitions();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewCompetition(prev => ({ ...prev, [name]: value }));
  };

  const handleCreate = async () => {
    if (!newCompetition.name.trim()) {
      setError('Competition name is required');
      return;
    }
    
    try {
      const response = await createCompetition(newCompetition);
      // Add new competition to state using functional update
      setCompetitions(prev => [...prev, response.data]);
      setNewCompetition({ 
        name: '', 
        submission_start: '', 
        submission_end: '',
        evaluation_end: ''
      });
      setError('');
    } catch (error) {
      console.error('Failed to create competition:', error);
      setError('Failed to create competition. Please try again.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this competition?')) {
      try {
        await deleteCompetition(id);
        // Remove competition from state
        setCompetitions(prev => prev.filter(comp => comp.id !== id));
        setError('');
      } catch (error) {
        console.error('Failed to delete competition:', error);
        setError('Failed to delete competition. Please try again.');
      }
    }
  };

  if (loading) return <div style={styles.loading}>Loading competitions...</div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Manage Competitions</h1>
      
      {error && <div style={styles.error}>{error}</div>}
      
      <div style={styles.formSection}>
        <h2 style={styles.sectionTitle}>Create New Competition</h2>
        <div style={styles.formGroup}>
          <label style={styles.label}>Name</label>
          <input
            type="text"
            name="name"
            value={newCompetition.name}
            onChange={handleInputChange}
            style={styles.input}
            required
          />
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}>Submission Start Date</label>
          <input
            type="datetime-local"
            name="submission_start"
            value={newCompetition.submission_start}
            onChange={handleInputChange}
            style={styles.input}
            required
          />
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}>Submission End Date</label>
          <input
            type="datetime-local"
            name="submission_end"
            value={newCompetition.submission_end}
            onChange={handleInputChange}
            style={styles.input}
            required
          />
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}>Evaluation End Date</label>
          <input
            type="datetime-local"
            name="evaluation_end"
            value={newCompetition.evaluation_end}
            onChange={handleInputChange}
            style={styles.input}
            required
          />
        </div>
        <button 
          onClick={handleCreate} 
          style={styles.createButton}
        >
          Create Competition
        </button>
      </div>

      <div style={styles.listSection}>
        <h2 style={styles.sectionTitle}>Active Competitions</h2>
        <div style={styles.competitionList}>
          {competitions.length === 0 ? (
            <p>No competitions found</p>
          ) : (
            competitions.map(competition => (
              <div key={competition.id} style={styles.competitionCard}>
                <h3 style={styles.compTitle}>{competition.name}</h3>
                <p>
                  <strong>Submission:</strong> {new Date(competition.submission_start).toLocaleString()} 
                  {' - '}
                  {new Date(competition.submission_end).toLocaleString()}
                </p>
                <p>
                  <strong>Evaluation:</strong> {new Date(competition.submission_end).toLocaleString()} 
                  {' - '}
                  {new Date(competition.evaluation_end).toLocaleString()}
                </p>
                <button 
                  onClick={() => handleDelete(competition.id)}
                  style={styles.deleteButton}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '24px'
  },
  title: {
    marginBottom: '24px',
    color: '#2d3748'
  },
  formSection: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '24px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    marginBottom: '32px'
  },
  sectionTitle: {
    marginBottom: '16px',
    color: '#3182ce'
  },
  formGroup: {
    marginBottom: '16px'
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
  createButton: {
    backgroundColor: '#3182ce',
    color: 'white',
    padding: '10px 16px',
    border: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer'
  },
  listSection: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '24px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
  },
  competitionList: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '20px'
  },
  competitionCard: {
    backgroundColor: '#f7fafc',
    borderRadius: '8px',
    padding: '16px',
    border: '1px solid #e2e8f0'
  },
  compTitle: {
    marginBottom: '8px',
    color: '#2b6cb0'
  },
  deleteButton: {
    backgroundColor: '#e53e3e',
    color: 'white',
    padding: '6px 12px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    marginTop: '12px'
  },
  loading: {
    padding: '24px',
    textAlign: 'center'
  },
  error: {
    color: '#e53e3e',
    backgroundColor: '#fff5f5',
    padding: '12px',
    borderRadius: '4px',
    marginBottom: '16px',
    textAlign: 'center'
  }
};

export default CompetitionPage;