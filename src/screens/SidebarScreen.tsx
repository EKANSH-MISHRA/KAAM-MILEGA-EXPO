import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn, SlideInRight } from 'react-native-reanimated';
import { useAuth } from '../context/AuthContext';

interface SidebarScreenProps {
  onClose: () => void;
  onNavigate: (screen: string) => void;
}

export default function SidebarScreen({ onClose, onNavigate }: SidebarScreenProps) {
  const { user, logout } = useAuth();

  const menuItems = [
    { icon: 'home-outline', label: 'Home', screen: 'customer-dashboard' },
    { icon: 'build-outline', label: 'My Services', screen: 'my-services' },
    { icon: 'calendar-outline', label: 'Bookings', screen: 'bookings' },
    { icon: 'wallet-outline', label: 'Wallet', screen: 'wallet' },
    { icon: 'star-outline', label: 'Reviews', screen: 'reviews' },
    { icon: 'settings-outline', label: 'Settings', screen: 'settings' },
    { icon: 'help-circle-outline', label: 'Help & Support', screen: 'help' },
  ];

  return (
    <View className="absolute inset-0 z-50 bg-[#0A0F1C]/90">
      <TouchableOpacity
        onPress={onClose}
        className="absolute inset-0"
        activeOpacity={1}
      />
      <Animated.View
        entering={SlideInRight}
        className="absolute right-0 top-0 bottom-0 w-[75%] bg-[#141A2A]"
      >
        <View className="px-4 py-6 border-b border-gray-700">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-white text-xl font-bold">Menu</Text>
            <TouchableOpacity
              onPress={onClose}
              className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center"
            >
              <Ionicons name="close" size={24} color="white" />
            </TouchableOpacity>
          </View>
          <View className="flex-row items-center gap-3">
            <View className="w-12 h-12 rounded-full bg-[#007BFF] items-center justify-center">
              <Text className="text-white text-lg font-bold">
                {user?.name?.[0]?.toUpperCase() || 'U'}
              </Text>
            </View>
            <View>
              <Text className="text-white font-semibold">{user?.name || 'User'}</Text>
              <Text className="text-gray-400 text-sm capitalize">{user?.role || 'User'}</Text>
            </View>
          </View>
        </View>

        <ScrollView className="flex-1 px-4 py-4">
          {menuItems.map((item, index) => (
            <Animated.View key={index} entering={FadeIn.delay(index * 50)}>
              <TouchableOpacity
                onPress={() => {
                  onNavigate(item.screen);
                }}
                className="flex-row items-center gap-3 py-4 border-b border-gray-700/50"
              >
                <Ionicons name={item.icon as any} size={24} color="#6B7280" />
                <Text className="text-white font-semibold flex-1">{item.label}</Text>
                <Ionicons name="chevron-forward" size={20} color="#6B7280" />
              </TouchableOpacity>
            </Animated.View>
          ))}
        </ScrollView>

        <View className="px-4 py-4 border-t border-gray-700">
          <TouchableOpacity
            onPress={() => {
              logout();
              onClose();
            }}
            className="flex-row items-center gap-3 py-4"
          >
            <Ionicons name="log-out-outline" size={24} color="#EF4444" />
            <Text className="text-red-500 font-semibold">Logout</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
}
