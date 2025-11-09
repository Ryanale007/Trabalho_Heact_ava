import axios from 'axios';
import { Cliente } from '../types/Cliente';

const api = axios.create({
  baseURL: 'http://localhost:3001',
});

export const clienteService = {
  getAll: async (): Promise<Cliente[]> => {
    const response = await api.get('/clientes');
    return response.data;
  },

  getById: async (id: number): Promise<Cliente> => {
    const response = await api.get(`/clientes/${id}`);
    return response.data;
  },

  create: async (cliente: Omit<Cliente, 'id'>): Promise<Cliente> => {
    const response = await api.post('/clientes', cliente);
    return response.data;
  },

  update: async (id: number, cliente: Cliente): Promise<Cliente> => {
    const response = await api.put(`/clientes/${id}`, cliente);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/clientes/${id}`);
  },
};

