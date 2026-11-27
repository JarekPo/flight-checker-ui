import { api } from './api';

export const getRoutes = async () => {
  return api('/fares/routes');
};

export const getFares = async (origin: string, destination: string, month: string) => {
  return api('/fares', {
    params: { origin, destination, month },
  });
};
