import { mockUsers } from '../utils/mockData';

const authService = {
  register: async (userData) => {
    const existingUser = mockUsers.find(u => u.email === userData.email);
    if (existingUser) {
      return Promise.reject({
        response: {
          status: 400,
          data: { message: 'Email already registered' },
        },
      });
    }

    const newUser = {
      _id: `user${Date.now()}`,
      ...userData,
      role: 'user',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.name}`,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    mockUsers.push(newUser);

    const token = btoa(JSON.stringify({ id: newUser._id, email: newUser.email }));
    localStorage.setItem('token', token);

    return Promise.resolve({
      user: { ...newUser, password: undefined },
      token,
    });
  },

  login: async (credentials) => {
    const user = mockUsers.find(u => u.email === credentials.email);

    if (!user) {
      return Promise.reject({
        response: {
          status: 401,
          data: { message: 'Invalid email or password' },
        },
      });
    }

    const token = btoa(JSON.stringify({ id: user._id, email: user.email }));
    localStorage.setItem('token', token);

    return Promise.resolve({
      user: { ...user, password: undefined },
      token,
    });
  },

  logout: async () => {
    localStorage.removeItem('token');
    return Promise.resolve({ message: 'Logged out successfully' });
  },

  getMe: async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      return Promise.reject({
        response: {
          status: 401,
          data: { message: 'Not authenticated' },
        },
      });
    }

    try {
      const decoded = JSON.parse(atob(token));
      const user = mockUsers.find(u => u._id === decoded.id);

      if (!user) {
        return Promise.reject({
          response: {
            status: 404,
            data: { message: 'User not found' },
          },
        });
      }

      return Promise.resolve({ ...user, password: undefined });
    } catch (error) {
      return Promise.reject({
        response: {
          status: 401,
          data: { message: 'Invalid token' },
        },
      });
    }
  },

  updateProfile: async (userData) => {
    const token = localStorage.getItem('token');
    if (!token) {
      return Promise.reject({
        response: {
          status: 401,
          data: { message: 'Not authenticated' },
        },
      });
    }

    try {
      const decoded = JSON.parse(atob(token));
      const userIndex = mockUsers.findIndex(u => u._id === decoded.id);

      if (userIndex === -1) {
        return Promise.reject({
          response: {
            status: 404,
            data: { message: 'User not found' },
          },
        });
      }

      const updatedUser = { ...mockUsers[userIndex], ...userData, updatedAt: new Date() };
      mockUsers[userIndex] = updatedUser;

      return Promise.resolve({ ...updatedUser, password: undefined });
    } catch (error) {
      return Promise.reject({
        response: {
          status: 401,
          data: { message: 'Invalid token' },
        },
      });
    }
  },

  changePassword: async (passwordData) => {
    return Promise.resolve({ message: 'Password changed successfully' });
  },

  requestPasswordReset: async (email) => {
    return Promise.resolve({ message: 'Password reset email sent' });
  },

  resetPassword: async (token, password) => {
    return Promise.resolve({ message: 'Password reset successfully' });
  },
};

export default authService;
