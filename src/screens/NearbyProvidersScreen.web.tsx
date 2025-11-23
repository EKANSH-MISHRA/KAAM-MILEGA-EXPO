import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

interface Provider {
  id: number;
  name: string;
  service: string;
  rating: number;
  distance: string;
  price: string;
}

const mockProviders: Provider[] = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    service: 'Plumber',
    rating: 4.8,
    distance: '1.2 km',
    price: '₹300/hr',
  },
  {
    id: 2,
    name: 'Amit Singh',
    service: 'Electrician',
    rating: 4.9,
    distance: '0.8 km',
    price: '₹400/hr',
  },
  {
    id: 3,
    name: 'Suresh Patel',
    service: 'Carpenter',
    rating: 4.7,
    distance: '2.1 km',
    price: '₹350/hr',
  },
  {
    id: 4,
    name: 'Vikram Mehta',
    service: 'Painter',
    rating: 4.6,
    distance: '1.5 km',
    price: '₹250/hr',
  },
];

interface NearbyProvidersScreenProps {
  onBack: () => void;
  onProviderSelect?: (provider: Provider) => void;
}

export default function NearbyProvidersScreen({ onBack, onProviderSelect }: NearbyProvidersScreenProps) {
  const [selectedProvider, setSelectedProvider] = useState<Provider>(mockProviders[0]);

  return (
    <View className="flex-1 bg-[#0A0F1C]">
      <View className="bg-[#141A2A] px-4 py-4 flex-row items-center justify-between">
        <TouchableOpacity
          onPress={onBack}
          className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center"
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-lg font-semibold">Nearby Providers</Text>
        <TouchableOpacity className="w-10 h-10 rounded-full bg-[#007BFF] items-center justify-center">
          <Ionicons name="options" size={20} color="white" />
        </TouchableOpacity>
      </View>

      <LinearGradient
        colors={['#1A2332', '#141A2A']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        className="mx-4 mt-4 rounded-3xl p-6 border border-[#007BFF]/20"
      >
        <View className="flex-row items-center gap-4 mb-4">
          <Ionicons name="map" size={32} color="#00D9FF" />
          <View>
            <Text className="text-white font-semibold text-lg">Map Preview (Mobile Only)</Text>
            <Text className="text-gray-400 text-sm">
              Map view is available in the mobile app. You can still explore nearby providers from the list below.
            </Text>
          </View>
        </View>
        <View className="h-48 rounded-2xl border border-dashed border-[#00D9FF]/30 items-center justify-center bg-[#0A0F1C]/60">
          <Ionicons name="navigate-circle" size={48} color="#007BFF" />
          <Text className="text-gray-400 mt-3">Interactive map available on the mobile build.</Text>
        </View>
      </LinearGradient>

      <Animated.View entering={FadeIn} className="bg-[#141A2A] rounded-t-3xl p-4 mt-4 flex-1">
        <View className="w-12 h-1 bg-gray-600 rounded-full mx-auto mb-4" />
        <ScrollView showsVerticalScrollIndicator={false}>
          <View className="space-y-3">
            {mockProviders.map((provider) => (
              <TouchableOpacity
                key={provider.id}
                onPress={() => setSelectedProvider(provider)}
                className={`w-full rounded-2xl p-4 ${
                  selectedProvider.id === provider.id
                    ? 'bg-[#007BFF]/20 border-2 border-[#007BFF]'
                    : 'bg-[#0A0F1C]'
                }`}
              >
                <View className="flex-row items-center justify-between mb-2">
                  <View className="flex-row items-center gap-3">
                    <View className="w-12 h-12 rounded-full bg-[#007BFF] items-center justify-center">
                      <Text className="text-white font-semibold">{provider.name[0]}</Text>
                    </View>
                    <View>
                      <Text className="text-white font-semibold">{provider.name}</Text>
                      <Text className="text-gray-400 text-sm">{provider.service}</Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    onPress={() => onProviderSelect && onProviderSelect(provider)}
                    className="w-10 h-10 rounded-full bg-[#007BFF] items-center justify-center"
                  >
                    <Ionicons name="call" size={20} color="white" />
                  </TouchableOpacity>
                </View>
                <View className="flex-row items-center gap-4">
                  <View className="flex-row items-center gap-1">
                    <Ionicons name="star" size={16} color="#FBBF24" />
                    <Text className="text-yellow-400 text-sm">{provider.rating}</Text>
                  </View>
                  <Text className="text-gray-400 text-sm">{provider.distance} away</Text>
                  <Text className="text-[#007BFF] text-sm">{provider.price}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </Animated.View>
    </View>
  );
}






