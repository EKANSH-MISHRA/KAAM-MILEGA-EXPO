import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';

const services = [
  'Plumber',
  'Electrician',
  'Carpenter',
  'Painter',
  'Home Cleaning',
  'Mechanic',
  'Salon at Home',
  'Photographer',
  'Tap Repair',
  'Pipe Fitting',
  'Tank Cleaning',
  'Bathroom Fitting',
  'Drainage Cleaning',
  'Leak Repair',
  'Wiring Repair',
  'Switch Installation',
  'Fan Installation',
  'Light Fitting',
  'AC Installation',
  'MCB Repair',
  'Furniture Repair',
  'Door Fitting',
  'Cabinet Making',
  'Bed Repair',
  'Window Repair',
  'Custom Furniture',
  'Wall Painting',
  'Exterior Painting',
  'Texture Painting',
  'Waterproofing',
  'Polish Work',
  'Stencil Art',
  'Deep Cleaning',
  'Bathroom Cleaning',
  'Kitchen Cleaning',
  'Sofa Cleaning',
  'Carpet Cleaning',
  'Pest Control',
  'Bike Service',
  'Car Service',
  'Oil Change',
  'Tire Replacement',
  'AC Repair',
  'General Checkup',
  'Haircut',
  'Hair Coloring',
  'Facial',
  'Manicure',
  'Massage',
  'Makeup',
  'Event Photography',
  'Portrait Shoot',
  'Product Photography',
  'Wedding Photography',
  'Video Shoot',
  'Drone Photography',
];

interface ServicesScreenProps {
  onBack: () => void;
  onServiceSelect: (service: string) => void;
}

export default function ServicesScreen({ onBack, onServiceSelect }: ServicesScreenProps) {
  return (
    <View className="flex-1 bg-[#0A0F1C]">
      <View className="bg-[#141A2A] px-4 py-4 flex-row items-center justify-between">
        <TouchableOpacity
          onPress={onBack}
          className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center"
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-lg font-semibold">Services</Text>
        <View className="w-10" />
      </View>

      <FlatList
        data={services}
        keyExtractor={(item) => item}
        numColumns={2}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        columnWrapperStyle={{ gap: 12 }}
        renderItem={({ item, index }) => (
          <Animated.View entering={FadeIn.delay(index * 30)} style={{ flex: 1 }}>
            <TouchableOpacity
              onPress={() => onServiceSelect(item)}
              className="bg-[#141A2A] rounded-2xl p-4 items-center"
              style={{ minHeight: 120 }}
            >
              <View className="w-16 h-16 rounded-full bg-[#007BFF]/10 items-center justify-center mb-3">
                <Ionicons name="build" size={32} color="#007BFF" />
              </View>
              <Text className="text-white text-center font-semibold mb-1">{item}</Text>
              <Text className="text-gray-400 text-xs text-center">50+ providers</Text>
            </TouchableOpacity>
          </Animated.View>
        )}
      />
    </View>
  );
}

