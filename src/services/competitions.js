import api from './api';

export const createCompetition = async (competitionData) => {
  return await api.post('/competitions', competitionData);
};

export const getAllCompetitions = async () => {
  return await api.get('/competitions');
};

export const deleteCompetition = async (id) => {
  return await api.delete(`/competitions/${id}`);
};

export const getActiveCompetition = async () => {
  return await api.get('/competitions/active');
};