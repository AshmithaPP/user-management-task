import type { User } from '../types';

const API_BASE = 'http://192.168.29.204:3001';

// Helper function to handle API responses
const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const errorText = await response.text();
    let errorMessage = `HTTP error! status: ${response.status}`;
    
    try {
      const errorData = JSON.parse(errorText);
      errorMessage = errorData.message || errorMessage;
    } catch {
      errorMessage = errorText || errorMessage;
    }
    
    throw new Error(errorMessage);
  }
  return response.json();
};

// Check if server is available
const checkServerAvailability = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${API_BASE}/users`, {
      method: 'HEAD',
      signal: AbortSignal.timeout(5000) // 5 second timeout
    });
    return response.ok;
  } catch {
    return false;
  }
};

export const userAPI = {
  // Get all users
  async getUsers(): Promise<User[]> {
    const isServerAvailable = await checkServerAvailability();
    if (!isServerAvailable) {
      throw new Error('Server is not available. Please make sure JSON server is running on port 3001.');
    }

    const response = await fetch(`${API_BASE}/users`);
    return handleResponse(response);
  },

  // Get user by ID
  async getUserById(id: number): Promise<User> {
    const response = await fetch(`${API_BASE}/users/${id}`);
    return handleResponse(response);
  },

  // Create new user
  async createUser(user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User> {
    const userWithTimestamps = {
      ...user,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const response = await fetch(`${API_BASE}/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userWithTimestamps),
    });
    return handleResponse(response);
  },

  // Update user
async updateUser(id: number, user: Partial<User>): Promise<User> {
  const response = await fetch(`${API_BASE}/users/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...user,
      updatedAt: new Date().toISOString(),
    }),
  });
  return handleResponse(response);
},

  // Delete user
  async deleteUser(id: number): Promise<void> {
    const response = await fetch(`${API_BASE}/users/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || `HTTP error! status: ${response.status}`);
    }
  },
};

// Validation functions
export const validateUser = (userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): {[key: string]: string} => {
  const errors: {[key: string]: string} = {};

  if (!userData.userName?.trim()) {
    errors.userName = 'User Name is required';
  } else if (userData.userName.trim().length < 2) {
    errors.userName = 'User Name must be at least 2 characters long';
  } else if (userData.userName.trim().length > 50) {
    errors.userName = 'User Name must be less than 50 characters';
  }

  if (!userData.countries || userData.countries.length === 0) {
    errors.countries = 'At least one country must be selected';
  }

  if (userData.userCode && userData.userCode.length > 20) {
    errors.userCode = 'User Code must be less than 20 characters';
  }

  return errors;
};