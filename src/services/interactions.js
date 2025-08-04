import api from './api';

export const recordInteraction = async (interactionData) => {
  return await api.post('/interactions', interactionData);
};