import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, BackHandler, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Toast from 'react-native-toast-message';
import './global.css';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { supabase } from './src/utils/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Import all screens
import SplashScreen from './src/screens/SplashScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import AuthScreen from './src/screens/AuthScreen';
import RoleSelectionScreen from './src/screens/RoleSelectionScreen';
import PANVerificationScreen from './src/screens/PANVerificationScreen';
import VerificationStatusScreen from './src/screens/VerificationStatusScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import CustomerDashboardScreen from './src/screens/CustomerDashboardScreen';
import JobDetailsScreen from './src/screens/JobDetailsScreen';
import AllJobsScreen from './src/screens/AllJobsScreen';
import NearbyProvidersScreen from './src/screens/NearbyProvidersScreen';
import ProviderDetailsScreen from './src/screens/ProviderDetailsScreen';
import BookingConfirmationScreen from './src/screens/BookingConfirmationScreen';
import PostJobScreen from './src/screens/PostJobScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import NotificationsScreen from './src/screens/NotificationsScreen';
import ServicesScreen from './src/screens/ServicesScreen';
import SidebarScreen from './src/screens/SidebarScreen';
import CompanyLoginScreen from './src/screens/CompanyLoginScreen';
import CompanyDetailsScreen from './src/screens/CompanyDetailsScreen';
import CompanyDashboardScreen from './src/screens/CompanyDashboardScreen';
import ServiceDetailsScreen from './src/screens/ServiceDetailsScreen';
import ServiceProviderDashboardScreen from './src/screens/ServiceProviderDashboardScreen';
import ServiceProviderProfileScreen from './src/screens/ServiceProviderProfileScreen';
import AdminDashboardScreen from './src/screens/AdminDashboardScreen';

// ... (existing imports)


import MyJobsScreen from './src/screens/MyJobsScreen';
import MyServicesScreen from './src/screens/MyServicesScreen';
import BookingsScreen from './src/screens/BookingsScreen';
import WalletScreen from './src/screens/WalletScreen';
import ReviewsScreen from './src/screens/ReviewsScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import HelpScreen from './src/screens/HelpScreen';
import EditProfileScreen from './src/screens/EditProfileScreen';
import ChangePasswordScreen from './src/screens/ChangePasswordScreen';
import SavedJobsScreen from './src/screens/SavedJobsScreen';
import JobSeekerDetailsScreen from './src/screens/JobSeekerDetailsScreen';
import PostedJobsScreen from './src/screens/PostedJobsScreen';
import ApplicationsScreen from './src/screens/ApplicationsScreen';
import InterviewsScreen from './src/screens/InterviewsScreen';
import HiresScreen from './src/screens/HiresScreen';
import ManageJobsScreen from './src/screens/ManageJobsScreen';
import BoostJobScreen from './src/screens/BoostJobScreen';
import EarningsScreen from './src/screens/EarningsScreen';
import JobsHistoryScreen from './src/screens/JobsHistoryScreen';
import ProfileAnalyticsScreen from './src/screens/ProfileAnalyticsScreen';
import ProviderNavigationScreen from './src/screens/ProviderNavigationScreen';
import AddMoneyScreen from './src/screens/AddMoneyScreen';
import ScanAndPayScreen from './src/screens/ScanAndPayScreen';
import { Job, JobSeeker } from './src/data/mockData';

type AppState =
  | 'splash'
  | 'onboarding'
  | 'auth'
  | 'role-selection'
  | 'company-login'
  | 'company-details'
  | 'pan-verification'
  | 'verification-status'
  | 'verification-pending'
  | 'dashboard'
  | 'customer-dashboard'
  | 'company-dashboard'
  | 'job-details'
  | 'all-jobs'
  | 'nearby-providers'
  | 'provider-details'
  | 'booking-confirmation'
  | 'post-job'
  | 'profile'
  | 'notifications'
  | 'services'
  | 'sidebar'
  | 'my-jobs'
  | 'my-services'
  | 'bookings'
  | 'wallet'
  | 'reviews'
  | 'settings'
  | 'help'
  | 'edit-profile'
  | 'change-password'
  | 'saved-jobs'
  | 'job-seeker-details'
  | 'posted-jobs'
  | 'applications'
  | 'interviews'
  | 'hires'
  | 'manage-jobs'
  | 'boost-job'
  | 'edit-job'
  | 'edit-company-profile'
  | 'service-details'
  | 'service-provider-dashboard'
  | 'edit-service-profile'
  | 'earnings'
  | 'jobs-history'
  | 'profile-analytics'
  | 'provider-navigation'
  | 'provider-navigation'
  | 'service-provider-profile'
  | 'add-money'
  | 'add-money'
  | 'scan-and-pay'
  | 'admin-dashboard';

// ... (interfaces)

// ... (AppContent component)

// ... (render logic)



interface BookingDetails {
  worker: {
    name: string;
    service: string;
    rating: number;
  };
  date: string;
  time: string;
  address: string;
  paymentMethod: string;
}

interface ProviderSummary {
  name: string;
  service: string;
  rating: number;
}

function AppContent() {
  const { user, session, signIn, signUp, signOut: logout, updateProfile, loading: authLoading } = useAuth();
  const [appState, setAppState] = useState<AppState>('splash');
  const [userName, setUserName] = useState('');
  const [userRole, setUserRole] = useState('');
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(false);
  const [onboardingChecked, setOnboardingChecked] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [selectedProvider, setSelectedProvider] = useState<any>(null);
  const [selectedJobSeeker, setSelectedJobSeeker] = useState<JobSeeker | null>(null);
  const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(null);
  const [navigationStack, setNavigationStack] = useState<AppState[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedJobForBoost, setSelectedJobForBoost] = useState<any>(null);
  const [selectedJobForEdit, setSelectedJobForEdit] = useState<any>(null);
  const [navigationParams, setNavigationParams] = useState<any>(null);

  const navigate = (screen: AppState, data?: any) => {
    if (appState !== 'sidebar') {
      setNavigationStack((prev) => [...prev, appState]);
    }
    if (screen === 'boost-job' && data) {
      setSelectedJobForBoost(data);
    }
    if (screen === 'edit-job' && data) {
      setSelectedJobForEdit(data);
    }
    if (data) {
      setNavigationParams(data);
    }
    setAppState(screen);
  };

  const goBack = () => {
    if (navigationStack.length > 0) {
      const previousScreen = navigationStack[navigationStack.length - 1];
      setNavigationStack((prev) => prev.slice(0, -1));
      setAppState(previousScreen);
    } else {
      setAppState('customer-dashboard');
    }
  };

  const handleOnboardingComplete = async () => {
    await AsyncStorage.setItem('hasSeenOnboarding', 'true');
    setHasSeenOnboarding(true);
    setAppState('role-selection');
  };

  useEffect(() => {
    const checkOnboarding = async () => {
      try {
        const value = await AsyncStorage.getItem('hasSeenOnboarding');
        if (value === 'true') {
          setHasSeenOnboarding(true);
        }
      } catch (error) {
        console.error('Error checking onboarding status:', error);
      } finally {
        setOnboardingChecked(true);
      }
    };
    checkOnboarding();
  }, []);

  useEffect(() => {
    if (!onboardingChecked || authLoading) return;

    if (user) {
      if (user.role === 'company') {
        setAppState('company-dashboard');
      } else if (user.role === 'service-provider') {
        setAppState('service-provider-dashboard');
      } else if (user.role === 'admin') {
        setAppState('admin-dashboard');
      } else {
        setAppState('customer-dashboard');
      }
    } else {
      if (hasSeenOnboarding) {
        setAppState('role-selection');
      } else {
        setAppState('onboarding');
      }
    }
  }, [user, authLoading, onboardingChecked, hasSeenOnboarding]);

  const handleRoleSelect = (role: string) => {
    setSelectedRole(role);
    setAppState('auth');
  };

  const handleAuthComplete = async (data: { name: string; email: string; password: string; mode: 'login' | 'signup' }) => {
    if (data.mode === 'login') {
      const { error } = await signIn(data.email, data.password);
      if (error) {
        Toast.show({
          type: 'error',
          text1: 'Login Failed',
          text2: error.message,
        });
      }
    } else {
      if (!selectedRole) {
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'No role selected. Please restart.',
        });
        setAppState('role-selection');
        return;
      }

      const { error } = await signUp(data.email, data.password, data.name, selectedRole);
      if (error) {
        Toast.show({
          type: 'error',
          text1: 'Signup Failed',
          text2: error.message,
        });
        return;
      }

      setUserName(data.name);

      if (selectedRole === 'company') {
        setAppState('company-details');
      } else if (selectedRole === 'service-provider') {
        setAppState('service-details');
      } else if (selectedRole === 'job-seeker') {
        setAppState('pan-verification');
      }
    }
  };

  const handleAdminLogin = async () => {
    Toast.show({
      type: 'info',
      text1: 'Admin Login',
      text2: 'Please use the main login form with admin credentials.',
    });
  };

  const handleCompanyLoginComplete = () => {
    setAppState('company-details');
  };

  const handleBackFromPAN = () => {
    setAppState('role-selection');
  };

  const handleVerificationComplete = async (success: boolean) => {
    if (success) {
      setAppState('dashboard');
    } else {
      setAppState('pan-verification');
    }
  };

  const handleAdminApprove = async () => {
    setAppState('dashboard');
  };

  const handlePANSubmit = async (panData: { panNumber: string; panImage: string }) => {
    await updateProfile({
      verificationStatus: 'pending',
      panVerified: false,
      panNumber: panData.panNumber,
      // panImage: panData.panImage // TODO: Upload image to storage first
    });
    setAppState('verification-status');
  };

  const handleCompanyDetailsSubmit = async (companyData: {
    name: string;
    logo: string | null;
    industry: string;
    size: string;
    location: string;
    website: string;
    description: string;
  }) => {
    const { error } = await updateProfile({
      company_name: companyData.name,
      companyLogo: companyData.logo || undefined,
      industry: companyData.industry,
      company_size: companyData.size,
      location: companyData.location,
      website: companyData.website,
      companyDescription: companyData.description,
    });

    if (error) {
      console.error('Update Profile Error:', error);
      Alert.alert('Update Failed', error.message || JSON.stringify(error));
      return;
    }
    setAppState('company-dashboard');
  };

  const handleServiceDetailsSubmit = async (serviceData: any) => {
    const { error } = await updateProfile({
      ...serviceData,
    });

    if (error) {
      Toast.show({ type: 'error', text1: 'Update Failed', text2: error.message });
      return;
    }
    setAppState('service-provider-dashboard');
  };

  const handleNavigate = (screen: string, data?: any) => {
    console.log('Navigating to:', screen); // Debug log
    if (screen === 'sidebar') {
      setIsSidebarOpen(true);
      return;
    }
    const screenMap: { [key: string]: AppState } = {
      dashboard: 'dashboard',
      profile: 'profile',
      notifications: 'notifications',
      sidebar: 'sidebar',
      'post-job': 'post-job',
      map: 'nearby-providers',
      services: 'services',
      'all-jobs': 'all-jobs',
      'view-all-jobs': 'all-jobs',
      'view-all-services': 'services',
      'my-jobs': 'my-jobs',
      'my-services': 'my-services',
      bookings: 'bookings',
      wallet: 'wallet',
      reviews: 'reviews',
      settings: 'settings',
      help: 'help',
      applications: 'applications',
      'edit-profile': 'edit-profile',
      'saved-jobs': 'saved-jobs',
      'posted-jobs': 'posted-jobs',
      interviews: 'interviews',
      hires: 'hires',
      'manage-jobs': 'manage-jobs',
      'boost-job': 'boost-job',
      'edit-job': 'edit-job',
      'edit-company-profile': 'edit-company-profile',
      'edit-service-profile': 'edit-service-profile',
      'earnings': 'earnings',
      'jobs-history': 'jobs-history',
      'profile-analytics': 'profile-analytics',
      'provider-navigation': 'provider-navigation',
      'service-provider-profile': 'service-provider-profile',
      'add-money': 'add-money',
      'scan-and-pay': 'scan-and-pay',
      'customer-dashboard': 'customer-dashboard',
    };
    if (screenMap[screen]) {
      console.log('Mapped to AppState:', screenMap[screen]); // Debug log
      navigate(screenMap[screen], data);
    } else {
      console.log('Screen not found in map:', screen); // Debug log
    }
  };

  const handleJobSelect = (job: Job) => {
    setSelectedJob(job);
    navigate('job-details');
  };

  const handleProviderSelect = (provider: any) => {
    setSelectedProvider(provider);
    navigate('provider-details');
  };

  const handleJobSeekerSelect = (jobSeeker: JobSeeker) => {
    setSelectedJobSeeker(jobSeeker);
    navigate('job-seeker-details');
  };

  const handleBookProvider = (provider: any, date: Date, time: string) => {
    setBookingDetails({
      worker: {
        name: provider.name,
        service: provider.service,
        rating: provider.rating,
      },
      date: date.toLocaleDateString(),
      time: time,
      address: 'Your address here', // You might want to get this from user profile
      paymentMethod: 'cash',
    });
    navigate('booking-confirmation');
  };

  const handleServiceSelect = (service: string) => {
    // You might want to store the selected service category here if needed
    navigate('nearby-providers');
  };

  const handlePostJobSubmit = async (jobData: any) => {
    if (!session?.user) {
      Toast.show({ type: 'error', text1: 'Error', text2: 'You must be logged in to post a job' });
      return;
    }

    try {
      // Check subscription limit
      if (user?.subscription_tier !== 'premium') {
        const { count, error: countError } = await supabase
          .from('jobs')
          .select('*', { count: 'exact', head: true })
          .eq('posted_by', session.user.id)
          .eq('is_active', true);

        if (countError) throw countError;

        if (count && count >= 1) {
          Alert.alert(
            'Limit Reached',
            'Free tier accounts can only post 1 active job. Upgrade to Premium for unlimited posts.',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Upgrade', onPress: () => navigate('settings') } // Navigate to settings/subscription
            ]
          );
          return;
        }
      }

      const { error } = await supabase.from('jobs').insert({
        posted_by: session.user.id,
        title: jobData.title,
        company_name: jobData.company,
        location: jobData.location,
        salary_min: parseFloat(jobData.salaryMin) || 0,
        salary_max: parseFloat(jobData.salaryMax) || 0,
        job_type: jobData.type,
        description: jobData.description,
        requirements: jobData.requirements.split(',').map((r: string) => r.trim()).filter((r: string) => r.length > 0),
        status: 'pending',
        is_active: true
      });

      if (error) throw error;

      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Job posted successfully!',
      });
      goBack();
    } catch (error: any) {
      console.error('Error posting job:', error);
      Toast.show({ type: 'error', text1: 'Error', text2: error.message });
    }
  };

  const handlePaymentMethodChange = (method: string) => {
    if (bookingDetails) {
      setBookingDetails({ ...bookingDetails, paymentMethod: method });
    }
  };

  const handleBookingContinue = async () => {
    console.log('handleBookingContinue called');
    console.log('Session:', !!session?.user);
    console.log('SelectedProvider:', !!selectedProvider);
    console.log('BookingDetails:', !!bookingDetails);

    if (!session?.user) {
      Alert.alert('Error', 'User session missing. Please login again.');
      return;
    }
    if (!selectedProvider) {
      Alert.alert('Error', 'Provider details missing. Please try again.');
      return;
    }
    if (!bookingDetails) {
      Alert.alert('Error', 'Booking details missing. Please try again.');
      return;
    }

    try {
      // Combine date and time
      const bookingDate = new Date(bookingDetails.date);
      // Note: Time parsing might be needed depending on format, assuming simple string for now or handled by backend

      const { error } = await supabase.from('bookings').insert({
        service_id: selectedProvider.serviceId || selectedProvider.id, // Fallback if serviceId not explicit
        customer_id: session.user.id,
        provider_id: selectedProvider.id,
        booking_date: bookingDate.toISOString(),
        status: 'pending',
        address: bookingDetails.address,
        payment_method: bookingDetails.paymentMethod,
        payment_status: 'pending'
      });

      if (error) throw error;

      Toast.show({
        type: 'success',
        text1: 'Booking Confirmed',
        text2: 'Your booking has been placed successfully!',
      });
      goBack();
    } catch (error: any) {
      console.error('Error creating booking:', error);
      Toast.show({ type: 'error', text1: 'Booking Failed', text2: error.message });
    }
  };

  const renderScreen = () => {
    if (appState === 'splash') {
      return <SplashScreen />;
    }

    if (appState === 'onboarding') {
      return <OnboardingScreen onComplete={handleOnboardingComplete} />;
    }

    if (appState === 'role-selection') {
      return <RoleSelectionScreen onRoleSelect={handleRoleSelect} />;
    }

    if (appState === 'auth') {
      return (
        <AuthScreen
          onComplete={handleAuthComplete}
          onAdminLogin={handleAdminLogin}
          initialMode={selectedRole ? 'signup' : 'login'}
        />
      );
    }

    if (appState === 'company-login') {
      return <CompanyLoginScreen onComplete={handleCompanyLoginComplete} onBack={() => setAppState('role-selection')} />;
    }

    if (appState === 'company-details') {
      return <CompanyDetailsScreen onBack={() => setAppState('company-login')} onSubmit={handleCompanyDetailsSubmit} />;
    }

    if (appState === 'pan-verification') {
      return (
        <PANVerificationScreen
          userName={userName}
          onSubmit={handlePANSubmit}
          onBack={handleBackFromPAN}
        />
      );
    }

    if (appState === 'verification-status') {
      return (
        <VerificationStatusScreen
          userName={userName}
          onVerificationComplete={handleVerificationComplete}
        />
      );
    }

    if (appState === 'verification-pending') {
      return (
        <View className="flex-1 bg-[#0A0F1C] items-center justify-center px-4" style={{ backgroundColor: '#0A0F1C' }}>
          <View className="items-center">
            <LinearGradient
              colors={['#007BFF', '#00D9FF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              className="w-24 h-24 rounded-full items-center justify-center mb-6"
            >
              <Text className="text-white text-4xl">⏳</Text>
            </LinearGradient>
            <Text className="text-white text-2xl mb-3 font-bold">Verification Pending</Text>
            <Text className="text-gray-400 mb-8 text-center max-w-sm">
              Hi {userName}, your PAN verification is under review. Our admin team will verify your
              details within 24-48 hours.
            </Text>
            <View className="bg-[#141A2A] rounded-2xl p-6 mb-6 w-full">
              <Text className="text-white mb-4 font-semibold">Verification Status</Text>
              <View className="space-y-4">
                <View className="flex-row items-start gap-3">
                  <View className="w-8 h-8 rounded-full bg-green-500 items-center justify-center">
                    <Text className="text-white">✓</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="text-white">PAN Details Submitted</Text>
                    <Text className="text-gray-400 text-sm">Completed</Text>
                  </View>
                </View>
                <View className="flex-row items-start gap-3">
                  <View className="w-8 h-8 rounded-full bg-[#007BFF] items-center justify-center">
                    <Text className="text-white">⏳</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="text-white">Admin Verification</Text>
                    <Text className="text-[#007BFF] text-sm">In Progress...</Text>
                  </View>
                </View>
              </View>
            </View>
            <TouchableOpacity
              onPress={handleAdminApprove}
              className="w-full bg-green-500 py-4 rounded-xl mb-3 items-center"
            >
              <Text className="text-white font-semibold">Admin Approve (Testing)</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                logout();
                setAppState('auth');
              }}
              className="w-full bg-[#141A2A] py-4 rounded-xl items-center"
            >
              <Text className="text-white font-semibold">Logout</Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    }

    if (appState === 'dashboard') {
      return (
        <DashboardScreen
          userName={user?.name || userName}
          userRole={user?.role || userRole}
          onNavigate={handleNavigate}
          onJobSelect={handleJobSelect}
        />
      );
    }

    if (appState === 'customer-dashboard') {
      return (
        <CustomerDashboardScreen
          userName={userName}
          onNavigate={handleNavigate}
        />
      );
    }

    if (appState === 'company-dashboard') {
      return (
        <CompanyDashboardScreen
          userName={user?.name || userName}
          companyLogo={user?.companyLogo}
          onJobSeekerSelect={handleJobSeekerSelect}
          onNavigate={handleNavigate}
          onLogout={() => {
            logout();
            setAppState('auth');
          }}
        />
      );
    }

    if (appState === 'edit-company-profile') {
      return (
        <CompanyDetailsScreen
          onBack={() => setAppState('company-dashboard')}
          onSubmit={(data) => {
            handleCompanyDetailsSubmit(data);
            Toast.show({
              type: 'success',
              text1: 'Success',
              text2: 'Profile updated successfully!',
            });
          }}
          initialData={{
            name: user?.name || '',
            logo: user?.companyLogo,
            industry: user?.industry || '',
            size: user?.company_size || '',
            location: user?.location || '',
            website: user?.website || '',
            description: user?.companyDescription || '',
          }}
        />
      );
    }

    if (appState === 'job-details' && selectedJob) {
      return (
        <JobDetailsScreen
          job={selectedJob}
          userRole={user?.role || userRole}
          onBack={goBack}
        />
      );
    }

    if (appState === 'all-jobs') {
      return <AllJobsScreen onJobSelect={handleJobSelect} onBack={goBack} />;
    }

    if (appState === 'nearby-providers') {
      return (
        <NearbyProvidersScreen
          onBack={goBack}
          onProviderSelect={handleProviderSelect}
        />
      );
    }

    if (appState === 'provider-details' && selectedProvider) {
      return (
        <ProviderDetailsScreen
          provider={selectedProvider}
          onBack={goBack}
          onBook={handleBookProvider}
        />
      );
    }

    if (appState === 'booking-confirmation' && bookingDetails) {
      return (
        <BookingConfirmationScreen
          bookingDetails={bookingDetails}
          onPaymentMethodChange={handlePaymentMethodChange}
          onContinue={handleBookingContinue}
        />
      );
    }

    if (appState === 'post-job') {
      return <PostJobScreen onBack={goBack} onSubmit={handlePostJobSubmit} />;
    }

    if (appState === 'edit-job') {
      return (
        <PostJobScreen
          onBack={goBack}
          onSubmit={handlePostJobSubmit}
          initialData={selectedJobForEdit}
        />
      );
    }

    if (appState === 'profile') {
      return <ProfileScreen onBack={goBack} onNavigate={handleNavigate} />;
    }

    if (appState === 'notifications') {
      return <NotificationsScreen onBack={goBack} />;
    }

    if (appState === 'services') {
      return <ServicesScreen onBack={goBack} onServiceSelect={handleServiceSelect} />;
    }

    if (appState === 'my-jobs') {
      return <MyJobsScreen onBack={goBack} onNavigate={handleNavigate} />;
    }

    if (appState === 'my-services') {
      return <MyServicesScreen onBack={goBack} />;
    }

    if (appState === 'bookings') {
      return <BookingsScreen onBack={goBack} />;
    }

    if (appState === 'wallet') {
      return <WalletScreen onBack={goBack} onNavigate={handleNavigate} />;
    }

    if (appState === 'reviews') {
      return <ReviewsScreen onBack={goBack} />;
    }

    if (appState === 'settings') {
      return <SettingsScreen onBack={goBack} onNavigate={handleNavigate} />;
    }

    if (appState === 'admin-dashboard') {
      return (
        <AdminDashboardScreen
          onNavigate={handleNavigate}
          onLogout={() => {
            logout();
            setAppState('auth');
          }}
        />
      );
    }

    if (appState === 'help') {
      return <HelpScreen onBack={goBack} />;
    }

    if (appState === 'edit-profile') {
      return <EditProfileScreen onBack={goBack} />;
    }

    if (appState === 'change-password') {
      return <ChangePasswordScreen onBack={goBack} />;
    }

    if (appState === 'saved-jobs') {
      return <SavedJobsScreen onBack={goBack} onNavigate={handleNavigate} />;
    }

    if (appState === 'job-seeker-details' && selectedJobSeeker) {
      return <JobSeekerDetailsScreen jobSeeker={selectedJobSeeker} onBack={goBack} />;
    }

    if (appState === 'posted-jobs') {
      return <PostedJobsScreen onBack={goBack} onNavigate={handleNavigate} />;
    }

    if (appState === 'applications') {
      return <ApplicationsScreen onBack={goBack} onNavigate={handleNavigate} onJobSeekerSelect={handleJobSeekerSelect} />;
    }

    if (appState === 'interviews') {
      return <InterviewsScreen onBack={goBack} onNavigate={handleNavigate} />;
    }

    if (appState === 'hires') {
      return <HiresScreen onBack={goBack} onNavigate={handleNavigate} onJobSeekerSelect={handleJobSeekerSelect} />;
    }

    if (appState === 'manage-jobs') {
      return <ManageJobsScreen onBack={goBack} onNavigate={handleNavigate} />;
    }

    if (appState === 'service-details') {
      return (
        <ServiceDetailsScreen
          onBack={() => setAppState('role-selection')}
          onSubmit={handleServiceDetailsSubmit}
        />
      );
    }

    if (appState === 'service-provider-dashboard') {
      return (
        <ServiceProviderDashboardScreen
          userName={user?.name || userName}
          profileImage={user?.profileImage}
          serviceCategory={user?.serviceCategory}
          rating={user?.rating}
          onNavigate={handleNavigate}
          onLogout={() => {
            logout();
            setAppState('auth');
          }}
        />
      );
    }

    if (appState === 'service-provider-profile') {
      return (
        <ServiceProviderProfileScreen
          onBack={goBack}
          onNavigate={handleNavigate}
        />
      );
    }

    if (appState === 'add-money') {
      return <AddMoneyScreen onBack={goBack} />;
    }

    if (appState === 'scan-and-pay') {
      return <ScanAndPayScreen onBack={goBack} />;
    }

    if (appState === 'edit-service-profile') {
      return (
        <ServiceDetailsScreen
          onBack={() => setAppState('service-provider-dashboard')}
          onSubmit={(data) => {
            handleServiceDetailsSubmit(data);
            Toast.show({
              type: 'success',
              text1: 'Success',
              text2: 'Profile updated successfully!',
            });
          }}
          initialData={user}
        />
      );
    }

    if (appState === 'earnings') {
      return <EarningsScreen onBack={() => setAppState('service-provider-dashboard')} />;
    }

    if (appState === 'jobs-history') {
      return <JobsHistoryScreen onBack={() => setAppState('service-provider-dashboard')} />;
    }

    if (appState === 'profile-analytics') {
      return <ProfileAnalyticsScreen onBack={() => setAppState('service-provider-dashboard')} />;
    }

    if (appState === 'provider-navigation') {
      return (
        <ProviderNavigationScreen
          route={{ params: navigationParams }}
          onBack={() => setAppState('service-provider-dashboard')}
          onComplete={() => {
            Toast.show({
              type: 'success',
              text1: 'Job Completed',
              text2: 'Payment has been added to your wallet',
            });
            setAppState('service-provider-dashboard');
          }}
        />
      );
    }

    if (appState === 'boost-job') {
      return (
        <BoostJobScreen
          onBack={goBack}
          onPaymentComplete={() => {
            Toast.show({
              type: 'success',
              text1: 'Success',
              text2: 'Job boosted successfully!',
            });
            goBack();
          }}
          jobData={selectedJobForBoost}
        />
      );
    }

    return null;
  };

  return (
    <View className="flex-1">
      {renderScreen()}
      {isSidebarOpen && (
        <SidebarScreen
          onClose={() => setIsSidebarOpen(false)}
          onNavigate={(screen) => {
            setIsSidebarOpen(false);
            handleNavigate(screen);
          }}
        />
      )}
    </View>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
      <Toast />
    </AuthProvider>
  );
}
