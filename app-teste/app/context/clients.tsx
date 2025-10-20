// Localização: context/clients.js (CORRIGIDO)

import React, { createContext, useContext, useState } from 'react';

// TIPOS
export type Client = {
  id: string;
  nome: string;
  telefone?: string;
  endereco?: string;
};

type ClientsContextValue = {
  clients: Client[];
  addClient: (c: Omit<Client, 'id'>) => void;
};

// 1. DADOS INICIAIS (MOCK DATA)
const MOCK_CLIENTS: Client[] = [
    { id: '1', nome: 'Maria Silva', telefone: '(81) 99999-1234', endereco: 'Rua das Flores, 120' },
    { id: '2', nome: 'João Ferreira', telefone: '(81) 88888-5678', endereco: 'Av. Principal, 45' },
    { id: '3', nome: 'Carla Souza', telefone: '(81) 97777-3333', endereco: 'Avenida Sete, 500' },
];

const ClientsContext = createContext<ClientsContextValue | undefined>(undefined);

export const ClientsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // 2. USANDO O MOCK DATA NA INICIALIZAÇÃO
  const [clients, setClients] = useState<Client[]>(MOCK_CLIENTS);

  const addClient = (c: Omit<Client, 'id'>) => {
    const newClient: Client = { id: String(Date.now()), ...c };
    setClients(prev => [newClient, ...prev]);
  };

  return (
    <ClientsContext.Provider value={{ clients, addClient }}>
      {children}
    </ClientsContext.Provider>
  );
};

export function useClients() {
  const ctx = useContext(ClientsContext);
  if (!ctx) throw new Error('useClients must be used within ClientsProvider');
  return ctx;
}