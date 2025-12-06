import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Tour, User, CartItem, Language } from '../types';

interface GlobalContextType {
  cart: CartItem[];
  favorites: Tour[];
  user: User | null;
  addToCart: (tour: Tour) => void;
  removeFromCart: (tourId: string) => void;
  toggleFavorite: (tour: Tour) => void;
  login: () => void;
  logout: () => void;
}

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export const GlobalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<Tour[]>([]);
  const [user, setUser] = useState<User | null>(null);

  const addToCart = (tour: Tour) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === tour.id);
      if (existing) {
        return prev.map(item => item.id === tour.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...tour, quantity: 1 }];
    });
  };

  const removeFromCart = (tourId: string) => {
    setCart(prev => prev.filter(item => item.id !== tourId));
  };

  const toggleFavorite = (tour: Tour) => {
    setFavorites(prev => {
      const exists = prev.find(t => t.id === tour.id);
      if (exists) {
        return prev.filter(t => t.id !== tour.id);
      }
      return [...prev, tour];
    });
  };

  const login = () => {
    // Mock login
    setUser({
      id: 'u1',
      name: 'Cosmic Traveler',
      email: 'traveler@helios.com',
      avatar: 'https://i.pravatar.cc/150?u=helios',
      tier: 'Gold'
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <GlobalContext.Provider value={{ cart, favorites, user, addToCart, removeFromCart, toggleFavorite, login, logout }}>
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobal = () => {
  const context = useContext(GlobalContext);
  if (!context) {
    throw new Error('useGlobal must be used within a GlobalProvider');
  }
  return context;
};
