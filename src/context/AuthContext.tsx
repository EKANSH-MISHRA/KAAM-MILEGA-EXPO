import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  id: string;
  name: string;
  phone?: string;
  email?: string;
  role?: string;
  panVerified?: boolean;
  verificationStatus?: 'pending' | 'approved' | 'rejected';
  appliedJobs?: string[];
  profileImage?: string;
  bio?: string;
  location?: string;
  skills?: string[];
  experience?: {
    id: string;
    company: string;
    role: string;
    startDate: string;
    endDate?: string;
    current?: boolean;
    description: string;
  }[];
  education?: {
    id: string;
    institution: string;
    degree: string;
    field: string;
    startYear: string;
    endYear?: string;
    current?: boolean;
  }[];
  certifications?: {
    id: string;
    name: string;
    issuer: string;
    year: string;
  }[];
  // Company-specific fields
  companyLogo?: string;
  industry?: string;
  companySize?: string;
  website?: string;
  companyDescription?: string;

  // Service Provider specific fields
  serviceCategory?: string;
  experienceYears?: number;
  hourlyRate?: number;
  providerBio?: string;
  availability?: string;
  rating?: number;
  reviews?: number;
}

interface AuthContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  isAuthenticated: boolean;
  loading: boolean;
  login: (userData: User) => Promise<void>;
  logout: () => Promise<void>;
  applyForJob: (jobId: string) => Promise<void>;
  updateProfileImage: (imageUri: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const userData = await AsyncStorage.getItem('user');
      if (userData) {
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.error('Error loading user:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (userData: User) => {
    try {
      const updatedUser = { ...userData, appliedJobs: userData.appliedJobs || [] };
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    } catch (error) {
      console.error('Error saving user:', error);
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('user');
      setUser(null);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const applyForJob = async (jobId: string) => {
    if (!user) return;
    try {
      const currentApplied = user.appliedJobs || [];
      if (currentApplied.includes(jobId)) return;

      const updatedUser = { ...user, appliedJobs: [...currentApplied, jobId] };
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    } catch (error) {
      console.error('Error applying for job:', error);
    }
  };

  const updateProfileImage = async (imageUri: string) => {
    if (!user) return;
    try {
      const updatedUser = { ...user, profileImage: imageUri };
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    } catch (error) {
      console.error('Error updating profile image:', error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        isAuthenticated: !!user,
        loading,
        login,
        logout,
        applyForJob,
        updateProfileImage,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

