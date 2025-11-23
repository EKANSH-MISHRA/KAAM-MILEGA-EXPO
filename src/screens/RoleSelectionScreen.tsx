import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import GradientBackground from '../components/GradientBackground';

interface Role {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  color: string;
}

const roles: Role[] = [
  {
    id: 'job-seeker',
    icon: 'briefcase',
    title: 'Job Seeker',
    description: 'Looking for employment opportunities',
    color: '#007BFF',
  },
  {
    id: 'company',
    icon: 'business',
    title: 'Company',
    description: 'Hiring talented professionals',
    color: '#00D9FF',
  },
  {
    id: 'service-provider',
    icon: 'build',
    title: 'Service Provider',
    description: 'Offering instant services',
    color: '#00FFA3',
  },
  {
    id: 'services',
    icon: 'person',
    title: 'Services',
    description: 'Browse and book nearby services',
    color: '#FF6B00',
  },
];

interface RoleSelectionScreenProps {
  onRoleSelect: (roleId: string) => void;
}

export default function RoleSelectionScreen({ onRoleSelect }: RoleSelectionScreenProps) {
  return (
    <GradientBackground className="flex-1">
      <View className="p-6 items-center">
        <Text className="text-white text-2xl mb-2 font-bold">Select Your Role</Text>
        <Text className="text-gray-400 text-center">Choose how you want to use Kaam Milega</Text>
      </View>

      <View className="flex-1 px-6 py-4">
        <View className="flex-row flex-wrap justify-between gap-4">
          {roles.map((role, index) => (
            <Animated.View
              key={role.id}
              entering={FadeIn.delay(index * 100)}
              style={{ width: '48%' }}
            >
              <TouchableOpacity
                onPress={() => onRoleSelect(role.id)}
                className="bg-[#141A2A] rounded-2xl p-5 items-center"
                style={{ aspectRatio: 1 }}
              >
                <View
                  className="p-4 rounded-2xl mb-4"
                  style={{ backgroundColor: `${role.color}20` }}
                >
                  <Ionicons name={role.icon} size={36} color={role.color} />
                </View>
                <Text className="text-white mb-2 text-center font-semibold">{role.title}</Text>
                <Text className="text-gray-400 text-sm text-center leading-tight" numberOfLines={2}>
                  {role.description}
                </Text>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>
      </View>

      <View className="p-6 items-center">
        <Text className="text-gray-500 text-sm text-center">
          You can switch roles anytime from settings
        </Text>
      </View>
    </GradientBackground>
  );
}

