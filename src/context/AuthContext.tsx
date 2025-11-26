import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';
import { Session } from '@supabase/supabase-js';

// Define User interface matching the 'profiles' table
export interface User {
  id: string;
  email?: string;
  name: string;
  phone?: string;
  role?: 'job-seeker' | 'company' | 'service-provider' | 'admin';
  avatar_url?: string;
  bio?: string;
  location?: string;
  is_active?: boolean;

  // Job Seeker Specifics
  resume_url?: string;
  portfolio_url?: string;
  skills?: string[];
  experience?: any[]; // JSONB
  education?: any[]; // JSONB
  certifications?: any[]; // JSONB
  languages?: string[];
  expected_salary?: string;
  gender?: string;
  date_of_birth?: string;

  // Company Specifics
  company_name?: string;
  company_type?: string;
  industry?: string;
  company_size?: string;
  website?: string;
  gst_number?: string;
  pan_number?: string;
  is_verified?: boolean;
  companyDescription?: string; // Mapped to bio or separate field if needed
  companyLogo?: string; // Mapped to avatar_url
  subscription_tier?: 'free' | 'premium';
  subscription_expiry?: string;

  // Service Provider Specifics
  service_radius?: number;
  availability?: string;
  hourly_rate?: number;
  serviceCategory?: string; // Mapped to industry or sub_category
  is_online?: boolean;
  rating?: number;
  wallet_balance?: number;

  // App State
  panVerified?: boolean; // Mapped to is_verified
  verificationStatus?: 'pending' | 'approved' | 'rejected';
  appliedJobs?: string[]; // Fetched separately usually, but keeping for compatibility
  profileImage?: string; // Mapped to avatar_url

  // UI-only fields for mapping
  providerBio?: string;
  hourlyRate?: number;
  experienceYears?: number;
  reviews?: number;
  panNumber?: string;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  isAuthenticated: boolean;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signUp: (email: string, password: string, name: string, role: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<{ error: any }>;
  applyForJob: (jobId: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session?.user) {
        fetchProfile(session.user.id);
      } else {
        setLoading(false);
      }
    });

    // 2. Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session?.user) {
        fetchProfile(session.user.id);
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) {
        console.error('Error fetching profile:', error);
      } else if (data) {
        const mappedUser: User = {
          ...data,
          companyLogo: data.avatar_url,
          profileImage: data.avatar_url,
          companyDescription: data.bio,
          panVerified: data.is_verified,
          verificationStatus: data.is_verified ? 'approved' : 'pending',
        };
        setUser(mappedUser);
      }
    } catch (err) {
      console.error('Unexpected error fetching profile:', err);
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) setLoading(false);
    return { data, error };
  };

  const signUp = async (email: string, password: string, name: string, role: string) => {
    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          role,
        },
      },
    });
    if (error) setLoading(false);
    return { data, error };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setSession(null);
  };

  const updateProfile = async (updates: Partial<User>) => {
    if (!user || !session?.user) return { error: 'No user logged in' };

    try {
      console.log('Updating profile with:', updates); // Debug log

      // Map UI fields back to DB fields
      const dbUpdates: any = {
        ...updates,
        updated_at: new Date().toISOString(),
      };

      // Handle specific mappings
      if (updates.companyLogo) dbUpdates.avatar_url = updates.companyLogo;
      if (updates.companyDescription) dbUpdates.bio = updates.companyDescription;
      if (updates.panVerified !== undefined) dbUpdates.is_verified = updates.panVerified;
      if (updates.panNumber) dbUpdates.pan_number = updates.panNumber;

      // Service Provider Mappings
      if (updates.profileImage) dbUpdates.avatar_url = updates.profileImage;
      if (updates.providerBio) dbUpdates.bio = updates.providerBio;
      if (updates.hourlyRate) dbUpdates.hourly_rate = updates.hourlyRate;
      if (updates.serviceCategory) dbUpdates.skills = [updates.serviceCategory];

      // Remove UI-only fields that don't exist in DB
      delete dbUpdates.panVerified;
      delete dbUpdates.verificationStatus;
      delete dbUpdates.companyLogo;
      delete dbUpdates.companyDescription;
      delete dbUpdates.appliedJobs;
      delete dbUpdates.profileImage; // Remove profileImage as it's mapped to avatar_url

      // Remove Service Provider UI fields
      delete dbUpdates.providerBio;
      delete dbUpdates.hourlyRate;
      delete dbUpdates.serviceCategory;
      delete dbUpdates.experienceYears;
      delete dbUpdates.reviews;

      console.log('DB Updates:', dbUpdates); // Debug log

      const { error } = await supabase
        .from('profiles')
        .update(dbUpdates)
        .eq('id', session.user.id);

      if (error) {
        console.error('Supabase update error:', error); // Debug log
        throw error;
      }

      // Refresh profile
      await fetchProfile(session.user.id);
      return { error: null };
    } catch (error) {
      console.error('Error updating profile:', error);
      return { error };
    }
  };

  const applyForJob = async (jobId: string) => {
    if (!user || !session?.user) return;
    try {
      const { error } = await supabase
        .from('applications')
        .insert({
          job_id: jobId,
          applicant_id: session.user.id,
          status: 'pending'
        });

      if (error) {
        // Check for duplicate application error
        if (error.code === '23505') {
          console.log('Already applied');
        } else {
          throw error;
        }
      }

      // Optionally refresh user or fetch applications list
    } catch (error) {
      console.error('Error applying for job:', error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        isAuthenticated: !!session,
        loading,
        signIn,
        signUp,
        signOut,
        updateProfile,
        applyForJob,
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

