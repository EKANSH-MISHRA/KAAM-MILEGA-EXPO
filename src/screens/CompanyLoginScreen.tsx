import React, { useMemo, useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';

interface CompanyLoginScreenProps {
  onComplete: () => void;
  onBack: () => void;
}

export default function CompanyLoginScreen({ onComplete, onBack }: CompanyLoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const emailValid = useMemo(() => /^[A-Za-z0-9._%+-]+@gmail\.com$/.test(email), [email]);
  const passwordValid = useMemo(() => password.length >= 8, [password]);
  const canLogin = emailValid && passwordValid;

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1 bg-[#0A0F1C]">
      <View className="bg-[#141A2A] px-4 py-4 flex-row items-center justify-between">
        <TouchableOpacity onPress={onBack} className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center">
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-lg font-semibold">Company Login</Text>
        <View className="w-10" />
      </View>

      <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeIn} className="space-y-4">
          <View className="bg-[#141A2A] rounded-2xl p-4">
            <Text className="text-white mb-2 font-semibold">Company Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="company@gmail.com"
              placeholderTextColor="#6B7280"
              keyboardType="email-address"
              autoCapitalize="none"
              className="bg-[#0A0F1C] text-white px-4 py-3 rounded-xl"
              style={{ borderBottomWidth: 1, borderBottomColor: email.length > 0 && !emailValid ? '#EF4444' : 'transparent' }}
            />
          </View>

          <View className="bg-[#141A2A] rounded-2xl p-4">
            <Text className="text-white mb-2 font-semibold">Password</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Enter password (min 8 chars)"
              placeholderTextColor="#6B7280"
              secureTextEntry
              className="bg-[#0A0F1C] text-white px-4 py-3 rounded-xl"
              style={{ borderBottomWidth: 1, borderBottomColor: password.length > 0 && !passwordValid ? '#EF4444' : 'transparent' }}
            />
          </View>

          <TouchableOpacity
            disabled={!canLogin}
            onPress={onComplete}
            className={`w-full ${canLogin ? 'bg-[#007BFF]' : 'bg-[#007BFF]/40'} py-4 rounded-xl items-center`}
          >
            <Text className="text-white font-semibold text-lg">Login</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}