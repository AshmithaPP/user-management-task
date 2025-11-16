import { useState, useEffect, useCallback } from 'react';
import type { User, ToastState } from '../types';
import { userAPI, validateUser } from '../services/api';

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastState[]>([]);

  // Toast 
  const addToast = useCallback((message: string, type: ToastState['type']) => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { message, type, id }]);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id));
    }, 5000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  }, []);

  // Fetch users
  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await userAPI.getUsers();
      setUsers(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch users';
      setError(errorMessage);
      addToast(errorMessage, 'error');
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  // Initial load
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Create user
  const createUser = useCallback(async (userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      // Validate before API call
      const validationErrors = validateUser(userData);
      if (Object.keys(validationErrors).length > 0) {
        const firstError = Object.values(validationErrors)[0];
        throw new Error(firstError);
      }

      const newUser = await userAPI.createUser(userData);
      setUsers(prev => [...prev, newUser]);
      addToast('User created successfully!', 'success');
      return newUser;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create user';
      addToast(errorMessage, 'error');
      throw err;
    }
  }, [addToast]);

  // Update user
  const updateUser = useCallback(async (id: number, userData: Partial<Omit<User, 'id' | 'createdAt' | 'updatedAt'>>) => {
    try {
      // Validate before API call
      const validationErrors = validateUser(userData as Omit<User, 'id' | 'createdAt' | 'updatedAt'>);
      if (Object.keys(validationErrors).length > 0) {
        const firstError = Object.values(validationErrors)[0];
        throw new Error(firstError);
      }

      const updatedUser = await userAPI.updateUser(id, userData);
      setUsers(prev => prev.map(user => user.id === id ? updatedUser : user));
      addToast('User updated successfully!', 'success');
      return updatedUser;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update user';
      addToast(errorMessage, 'error');
      throw err;
    }
  }, [addToast]);

  // Delete user
  const deleteUser = useCallback(async (id: number) => {
    try {
      await userAPI.deleteUser(id);
      setUsers(prev => prev.filter(user => user.id !== id));
      addToast('User deleted successfully!', 'success');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete user';
      addToast(errorMessage, 'error');
      throw err;
    }
  }, [addToast]);

  return {
    users,
    loading,
    error,
    toasts,
    createUser,
    updateUser,
    deleteUser,
    refetch: fetchUsers,
    removeToast,
  };
};