import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import * as ImagePicker from 'expo-image-picker';

interface CompanyDetailsScreenProps {
  onBack: () => void;
  onSubmit: (companyData: {
    name: string;
    logo: string | null;
    industry: string;
    size: string;
    location: string;
    website: string;
    description: string;
  }) => void;
  initialData?: {
    name: string;
    logo?: string;
    industry: string;
    size: string;
    location: string;
    website: string;
    description: string;
  };
}

export default function CompanyDetailsScreen({ onBack, onSubmit, initialData }: CompanyDetailsScreenProps) {
  const [companyName, setCompanyName] = useState('');
  const [industry, setIndustry] = useState('');
  const [size, setSize] = useState('');
  const [location, setLocation] = useState('');
  const [website, setWebsite] = useState('');
  const [description, setDescription] = useState('');
  const [logoUri, setLogoUri] = useState<string | null>(null);

  React.useEffect(() => {
    if (initialData) {
      setCompanyName(initialData.name || '');
      setIndustry(initialData.industry || '');
      setSize(initialData.size || '');
      setLocation(initialData.location || '');
      setWebsite(initialData.website || '');
      setDescription(initialData.description || '');
      setLogoUri(initialData.logo || null);
    }
  }, [initialData]);

  const canContinue = companyName.trim().length > 0 && industry.trim().length > 0 && location.trim().length > 0 && logoUri !== null;

  const pickLogo = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.7 });
    if (!result.canceled) {
      setLogoUri(result.assets[0].uri);
    }
  };

  const isEditing = !!initialData;

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1 bg-[#0A0F1C]">
      <View className="bg-[#141A2A] px-4 py-4 flex-row items-center justify-between">
        <TouchableOpacity onPress={onBack} className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center">
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-lg font-semibold">{isEditing ? 'Edit Profile' : 'Company Details'}</Text>
        <View className="w-10" />
      </View>

      <ScrollView
        className="flex-1 px-4"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 16, paddingBottom: 32 }}
      >
        <Animated.View entering={FadeIn} className="space-y-4">
          <View className="bg-[#141A2A] rounded-2xl p-4 items-center">
            <TouchableOpacity onPress={pickLogo} className="w-24 h-24 rounded-full bg-[#0A0F1C] items-center justify-center mb-3">
              {logoUri ? (
                <Image source={{ uri: logoUri }} style={{ width: 96, height: 96, borderRadius: 48 }} />
              ) : (
                <Ionicons name="image" size={28} color="#6B7280" />
              )}
            </TouchableOpacity>
            <Text className="text-gray-400 text-sm">Upload Company Logo *</Text>
          </View>

          <View className="bg-[#141A2A] rounded-2xl p-4">
            <Text className="text-white mb-2 font-semibold">Company Name *</Text>
            <TextInput
              value={companyName}
              onChangeText={setCompanyName}
              placeholder="e.g., Acme Technologies Pvt. Ltd."
              placeholderTextColor="#6B7280"
              className="bg-[#0A0F1C] text-white px-4 py-3 rounded-xl"
            />
          </View>

          <View className="bg-[#141A2A] rounded-2xl p-4">
            <Text className="text-white mb-2 font-semibold">Industry *</Text>
            <TextInput
              value={industry}
              onChangeText={setIndustry}
              placeholder="e.g., IT Services"
              placeholderTextColor="#6B7280"
              className="bg-[#0A0F1C] text-white px-4 py-3 rounded-xl"
            />
          </View>

          <View className="bg-[#141A2A] rounded-2xl p-4">
            <Text className="text-white mb-2 font-semibold">Company Size</Text>
            <TextInput
              value={size}
              onChangeText={setSize}
              placeholder="e.g., 200-500"
              placeholderTextColor="#6B7280"
              keyboardType="numeric"
              className="bg-[#0A0F1C] text-white px-4 py-3 rounded-xl"
            />
          </View>

          <View className="bg-[#141A2A] rounded-2xl p-4">
            <Text className="text-white mb-2 font-semibold">Location *</Text>
            <TextInput
              value={location}
              onChangeText={setLocation}
              placeholder="e.g., Bengaluru, Karnataka"
              placeholderTextColor="#6B7280"
              className="bg-[#0A0F1C] text-white px-4 py-3 rounded-xl"
            />
          </View>

          <View className="bg-[#141A2A] rounded-2xl p-4">
            <Text className="text-white mb-2 font-semibold">Website</Text>
            <TextInput
              value={website}
              onChangeText={setWebsite}
              placeholder="https://example.com"
              placeholderTextColor="#6B7280"
              autoCapitalize="none"
              className="bg-[#0A0F1C] text-white px-4 py-3 rounded-xl"
            />
          </View>

          <View className="bg-[#141A2A] rounded-2xl p-4">
            <Text className="text-white mb-2 font-semibold">About Company</Text>
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Brief description about your company..."
              placeholderTextColor="#6B7280"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              className="bg-[#0A0F1C] text-white px-4 py-3 rounded-xl"
              style={{ minHeight: 100 }}
            />
          </View>

          <TouchableOpacity
            disabled={!canContinue}
            onPress={() => onSubmit({
              name: companyName,
              logo: logoUri,
              industry,
              size,
              location,
              website,
              description
            })}
            className={`w-full ${canContinue ? 'bg-[#007BFF]' : 'bg-[#007BFF]/40'} py-4 rounded-xl items-center mb-4`}
          >
            <Text className="text-white font-semibold text-lg">{isEditing ? 'Update Profile' : 'Continue'}</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}