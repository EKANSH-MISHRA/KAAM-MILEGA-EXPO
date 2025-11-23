import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import { useAuth } from '../context/AuthContext';

interface ProfileScreenProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

export default function ProfileScreen({ onBack, onNavigate }: ProfileScreenProps) {
  const { user, logout, updateProfileImage } = useAuth();

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.5,
      });

      if (!result.canceled && result.assets[0].uri) {
        await updateProfileImage(result.assets[0].uri);
        Alert.alert('Success', 'Profile picture updated successfully!');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const menuItems = [
    {
      icon: 'person-outline',
      label: 'Edit Profile',
      onPress: () => onNavigate('edit-profile')
    },
    {
      icon: 'briefcase-outline',
      label: 'My Applications',
      onPress: () => onNavigate('my-jobs')
    },
    {
      icon: 'bookmark-outline',
      label: 'Saved Jobs',
      onPress: () => onNavigate('saved-jobs')
    },
    {
      icon: 'settings-outline',
      label: 'Settings',
      onPress: () => onNavigate('settings')
    },
    {
      icon: 'help-circle-outline',
      label: 'Help & Support',
      onPress: () => onNavigate('help')
    },
    {
      icon: 'document-text-outline',
      label: 'Terms & Privacy',
      onPress: () => Alert.alert('Coming Soon', 'Terms & Privacy feature is coming soon!')
    },
  ];

  return (
    <View className="flex-1 bg-[#0A0F1C]">
      <View className="bg-[#141A2A] px-4 py-4 flex-row items-center justify-between">
        <TouchableOpacity
          onPress={onBack}
          className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center"
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-lg font-semibold">Profile</Text>
        <TouchableOpacity
          onPress={() => Alert.alert('Coming Soon', 'Edit Profile feature is coming soon!')}
          className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center"
        >
          <Ionicons name="create-outline" size={20} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={['#141A2A', '#0A0F1C']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          className="px-4 py-8 items-center"
        >
          <TouchableOpacity onPress={pickImage} className="relative">
            <View className="w-24 h-24 rounded-full bg-[#007BFF] items-center justify-center mb-4 overflow-hidden border-2 border-white/20">
              {user?.profileImage ? (
                <Image key={user.profileImage} source={{ uri: user.profileImage }} className="w-full h-full" />
              ) : (
                <Text className="text-white text-3xl font-bold">
                  {user?.name?.[0]?.toUpperCase() || 'U'}
                </Text>
              )}
            </View>
            <View className="absolute bottom-4 right-0 w-8 h-8 bg-[#007BFF] rounded-full items-center justify-center border-2 border-[#141A2A]">
              <Ionicons name="camera" size={14} color="white" />
            </View>
          </TouchableOpacity>

          <Text className="text-white text-2xl mb-1 font-bold">{user?.name || 'User'}</Text>
          <Text className="text-gray-400 text-sm capitalize">{user?.role || 'User'}</Text>
          {user?.panVerified && (
            <View className="mt-3 bg-green-500/20 border border-green-500/30 px-4 py-2 rounded-full flex-row items-center gap-2">
              <Ionicons name="checkmark-circle" size={16} color="#10B981" />
              <Text className="text-green-500 text-sm">Verified</Text>
            </View>
          )}
        </LinearGradient>

        <View className="px-4 py-4 space-y-2">
          {menuItems.map((item, index) => (
            <Animated.View key={index} entering={FadeIn.delay(index * 50)}>
              <TouchableOpacity
                onPress={item.onPress}
                className="bg-[#141A2A] rounded-2xl p-4 flex-row items-center justify-between"
              >
                <View className="flex-row items-center gap-3">
                  <View className="w-10 h-10 rounded-full bg-[#007BFF]/10 items-center justify-center">
                    <Ionicons name={item.icon as any} size={20} color="#007BFF" />
                  </View>
                  <Text className="text-white font-semibold">{item.label}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#6B7280" />
              </TouchableOpacity>
            </Animated.View>
          ))}

          <Animated.View entering={FadeIn.delay(menuItems.length * 50)}>
            <TouchableOpacity
              onPress={logout}
              className="bg-red-500/10 border border-red-500/30 rounded-2xl p-4 flex-row items-center justify-center gap-2 mt-4"
            >
              <Ionicons name="log-out-outline" size={20} color="#EF4444" />
              <Text className="text-red-500 font-semibold">Logout</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </ScrollView>
    </View>
  );
}

