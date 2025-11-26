import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import GradientBackground from '../components/GradientBackground';

interface AuthScreenProps {
  onComplete: (data: { name: string; email: string; password: string; mode: 'login' | 'signup' }) => void;
  onAdminLogin?: () => void;
  initialMode?: 'login' | 'signup';
}

export default function AuthScreen({ onComplete, onAdminLogin, initialMode = 'login' }: AuthScreenProps) {
  const [authMode, setAuthMode] = useState<'login' | 'signup'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const emailValid = useMemo(() => /^[A-Za-z0-9._%+-]+@gmail\.com$/.test(email), [email]);
  const passwordValid = useMemo(() => password.length >= 8, [password]);
  const isLoginValid = useMemo(() => emailValid && passwordValid, [emailValid, passwordValid]);
  const isSignupValid = useMemo(
    () => name.trim().length > 2 && emailValid && passwordValid && confirmPassword === password,
    [confirmPassword, emailValid, passwordValid, name, password]
  );

  const handleSubmit = () => {
    if (authMode === 'login' && isLoginValid) {
      const userName = name.trim() || email.split('@')[0];
      onComplete({ name: userName, email, password, mode: 'login' });
      return;
    }

    if (authMode === 'signup' && isSignupValid) {
      onComplete({ name: name.trim(), email, password, mode: 'signup' });
    }
  };

  const toggleMode = () => {
    setAuthMode((prev) => (prev === 'login' ? 'signup' : 'login'));
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1">
      <GradientBackground className="flex-1">
        <SafeAreaView className="flex-1 px-4">
          <ScrollView
            contentContainerStyle={{ flexGrow: 1, paddingVertical: 24 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View className="flex-1" style={{ minHeight: 520 }}>
              <View className="mt-6" style={{ width: '100%', maxWidth: 480, alignSelf: 'center', alignItems: 'center' }}>
                <View className="p-4 rounded-2xl bg-[#007BFF] mb-4">
                  <Ionicons name="briefcase" size={48} color="white" />
                </View>
                <Text className="text-white text-2xl mb-2 font-bold">
                  {authMode === 'login' ? 'Login to Continue' : 'Create an Account'}
                </Text>
                <Text className="text-gray-400 text-center">
                  {authMode === 'login'
                    ? 'Enter your credentials to access dashboard'
                    : 'Sign up to explore jobs and services'}
                </Text>
              </View>

              <View className="flex-1 justify-center mt-10" style={{ maxWidth: 480, alignSelf: 'center', width: '100%' }}>
                <Animated.View entering={FadeIn.duration(300)} exiting={FadeOut.duration(300)} className="space-y-4">
                  {authMode === 'signup' && (
                    <View className="bg-[#141A2A] rounded-2xl p-4 flex-row items-center gap-3">
                      <Ionicons name="person" size={20} color="#007BFF" />
                      <TextInput
                        placeholder="Full Name"
                        placeholderTextColor="#6B7280"
                        value={name}
                        onChangeText={setName}
                        className="flex-1 text-white"
                      />
                    </View>
                  )}
                  <View className="bg-[#141A2A] rounded-2xl p-4 flex-row items-center gap-3">
                    <Ionicons name="mail" size={20} color="#007BFF" />
                    <TextInput
                      keyboardType="email-address"
                      placeholder="Email address"
                      placeholderTextColor="#6B7280"
                      value={email}
                      onChangeText={setEmail}
                      className="flex-1 text-white"
                      autoCapitalize="none"
                      style={{ borderBottomWidth: 1, borderBottomColor: email.length > 0 && !emailValid ? '#EF4444' : 'transparent' }}
                    />
                  </View>
                  <View className="bg-[#141A2A] rounded-2xl p-4 flex-row items-center gap-3">
                    <Ionicons name="lock-closed" size={20} color="#007BFF" />
                    <TextInput
                      secureTextEntry
                      placeholder="Password (min 8 chars)"
                      placeholderTextColor="#6B7280"
                      value={password}
                      onChangeText={setPassword}
                      className="flex-1 text-white"
                      style={{ borderBottomWidth: 1, borderBottomColor: password.length > 0 && !passwordValid ? '#EF4444' : 'transparent' }}
                    />
                  </View>
                  {authMode === 'signup' && (
                    <View className="bg-[#141A2A] rounded-2xl p-4 flex-row items-center gap-3">
                      <Ionicons name="lock-closed" size={20} color="#007BFF" />
                      <TextInput
                        secureTextEntry
                        placeholder="Confirm Password"
                        placeholderTextColor="#6B7280"
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                        className="flex-1 text-white"
                        style={{ borderBottomWidth: 1, borderBottomColor: confirmPassword.length > 0 && confirmPassword !== password ? '#EF4444' : 'transparent' }}
                      />
                    </View>
                  )}
                  <TouchableOpacity
                    onPress={handleSubmit}
                    disabled={authMode === 'login' ? !isLoginValid : !isSignupValid}
                    className={`w-full py-4 rounded-2xl flex-row items-center justify-center gap-2 ${(authMode === 'login' ? isLoginValid : isSignupValid) ? 'bg-[#007BFF]' : 'bg-gray-700'
                      }`}
                  >
                    <Text
                      className={
                        (authMode === 'login' ? isLoginValid : isSignupValid)
                          ? 'text-white font-semibold'
                          : 'text-gray-500'
                      }
                    >
                      {authMode === 'login' ? 'Login' : 'Create Account'}
                    </Text>
                    <Ionicons
                      name="arrow-forward"
                      size={20}
                      color={(authMode === 'login' ? isLoginValid : isSignupValid) ? 'white' : '#6B7280'}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={toggleMode}
                    className="w-full bg-[#007BFF]/10 border border-[#007BFF]/30 rounded-2xl px-4 py-3 items-center flex-row justify-center gap-2"
                  >
                    <Ionicons name={authMode === 'login' ? 'person-add' : 'log-in'} size={18} color="#00D9FF" />
                    <Text className="text-[#00D9FF] font-semibold">
                      {authMode === 'login' ? "Don't have an account? Sign up" : 'Already have an account? Login'}
                    </Text>
                  </TouchableOpacity>
                  {onAdminLogin && (
                    <TouchableOpacity onPress={onAdminLogin} className="w-full py-2">
                      <Text className="text-[#00D9FF] text-center font-semibold">Login as Admin</Text>
                    </TouchableOpacity>
                  )}
                </Animated.View>
              </View>

              <View className="items-center mt-10" style={{ maxWidth: 480, alignSelf: 'center' }}>
                <Text className="text-gray-500 text-sm text-center">
                  By continuing, you agree to our Terms & Privacy Policy
                </Text>
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      </GradientBackground>
    </KeyboardAvoidingView>
  );
}

