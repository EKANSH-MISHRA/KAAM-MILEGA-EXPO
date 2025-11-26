import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';

interface PostJobScreenProps {
  onBack: () => void;
  onSubmit: (jobData: any) => void;
  initialData?: any;
}

export default function PostJobScreen({ onBack, onSubmit, initialData }: PostJobScreenProps) {
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    salaryMin: '',
    salaryMax: '',
    type: 'Full-time',
    description: '',
    requirements: '',
  });

  React.useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        company: initialData.company || '',
        location: initialData.location || '',
        salaryMin: initialData.salaryMin?.toString() || '',
        salaryMax: initialData.salaryMax?.toString() || '',
        type: initialData.type || 'Full-time',
        description: initialData.description || '',
        requirements: initialData.requirements || '',
      });
    }
  }, [initialData]);

  const handleSubmit = () => {
    // Validate and submit
    onSubmit(formData);
  };

  const isEditing = !!initialData;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-[#0A0F1C]"
    >
      <View className="bg-[#141A2A] px-4 py-4 flex-row items-center justify-between">
        <TouchableOpacity
          onPress={onBack}
          className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center"
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-lg font-semibold">{isEditing ? 'Edit Job' : 'Post a Job'}</Text>
        <View className="w-10" />
      </View>

      <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeIn} className="space-y-4">
          <View className="bg-[#141A2A] rounded-2xl p-4">
            <Text className="text-white mb-2 font-semibold">Job Title *</Text>
            <TextInput
              value={formData.title}
              onChangeText={(text) => setFormData({ ...formData, title: text })}
              placeholder="e.g., Frontend Developer"
              placeholderTextColor="#6B7280"
              className="bg-[#0A0F1C] text-white px-4 py-3 rounded-xl"
            />
          </View>

          <View className="bg-[#141A2A] rounded-2xl p-4">
            <Text className="text-white mb-2 font-semibold">Company Name *</Text>
            <TextInput
              value={formData.company}
              onChangeText={(text) => setFormData({ ...formData, company: text })}
              placeholder="Your company name"
              placeholderTextColor="#6B7280"
              className="bg-[#0A0F1C] text-white px-4 py-3 rounded-xl"
            />
          </View>

          <View className="bg-[#141A2A] rounded-2xl p-4">
            <Text className="text-white mb-2 font-semibold">Location *</Text>
            <TextInput
              value={formData.location}
              onChangeText={(text) => setFormData({ ...formData, location: text })}
              placeholder="e.g., Mumbai, Maharashtra"
              placeholderTextColor="#6B7280"
              className="bg-[#0A0F1C] text-white px-4 py-3 rounded-xl"
            />
          </View>

          <View className="flex-row gap-4">
            <View className="flex-1 bg-[#141A2A] rounded-2xl p-4">
              <Text className="text-white mb-2 font-semibold">Min Salary (LPA) *</Text>
              <TextInput
                value={formData.salaryMin}
                onChangeText={(text) => setFormData({ ...formData, salaryMin: text })}
                placeholder="e.g., 8"
                placeholderTextColor="#6B7280"
                keyboardType="numeric"
                className="bg-[#0A0F1C] text-white px-4 py-3 rounded-xl"
              />
            </View>
            <View className="flex-1 bg-[#141A2A] rounded-2xl p-4">
              <Text className="text-white mb-2 font-semibold">Max Salary (LPA) *</Text>
              <TextInput
                value={formData.salaryMax}
                onChangeText={(text) => setFormData({ ...formData, salaryMax: text })}
                placeholder="e.g., 12"
                placeholderTextColor="#6B7280"
                keyboardType="numeric"
                className="bg-[#0A0F1C] text-white px-4 py-3 rounded-xl"
              />
            </View>
          </View>

          <View className="bg-[#141A2A] rounded-2xl p-4">
            <Text className="text-white mb-2 font-semibold">Job Type *</Text>
            <View className="flex-row gap-2">
              {['Full-time', 'Part-time', 'Contract', 'Remote'].map((type) => (
                <TouchableOpacity
                  key={type}
                  onPress={() => setFormData({ ...formData, type })}
                  className={`px-4 py-2 rounded-full ${formData.type === type ? 'bg-[#007BFF]' : 'bg-[#0A0F1C]'
                    }`}
                >
                  <Text className={formData.type === type ? 'text-white' : 'text-gray-400'}>
                    {type}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View className="bg-[#141A2A] rounded-2xl p-4">
            <Text className="text-white mb-2 font-semibold">Job Description *</Text>
            <TextInput
              value={formData.description}
              onChangeText={(text) => setFormData({ ...formData, description: text })}
              placeholder="Describe the role and responsibilities..."
              placeholderTextColor="#6B7280"
              multiline
              numberOfLines={6}
              className="bg-[#0A0F1C] text-white px-4 py-3 rounded-xl min-h-[120px]"
              textAlignVertical="top"
            />
          </View>

          <View className="bg-[#141A2A] rounded-2xl p-4">
            <Text className="text-white mb-2 font-semibold">Requirements *</Text>
            <TextInput
              value={formData.requirements}
              onChangeText={(text) => setFormData({ ...formData, requirements: text })}
              placeholder="Enter requirements separated by commas (e.g., React, TypeScript, Tailwind)"
              placeholderTextColor="#6B7280"
              multiline
              className="bg-[#0A0F1C] text-white px-4 py-3 rounded-xl"
            />
          </View>
        </Animated.View>
      </ScrollView>

      <View className="px-4 py-4 bg-[#141A2A] border-t border-gray-700">
        <TouchableOpacity
          onPress={handleSubmit}
          className="w-full bg-[#007BFF] py-4 rounded-xl items-center"
        >
          <Text className="text-white font-semibold text-lg">{isEditing ? 'Update Job' : 'Post Job'}</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

