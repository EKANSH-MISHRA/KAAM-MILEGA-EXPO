import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, FlatList, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';

interface Notification {
  id: string;
  type: 'job' | 'application' | 'message' | 'system';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'job',
    title: 'New Job Match',
    message: 'A new Frontend Developer position matches your profile',
    time: '2 hours ago',
    read: false,
  },
  {
    id: '2',
    type: 'application',
    title: 'Application Status',
    message: 'Your application for Graphic Designer has been viewed',
    time: '5 hours ago',
    read: false,
  },
  {
    id: '3',
    type: 'message',
    title: 'New Message',
    message: 'You have a new message from Tech Solutions Inc',
    time: '1 day ago',
    read: true,
  },
  {
    id: '4',
    type: 'system',
    title: 'Account Verified',
    message: 'Your PAN verification has been approved',
    time: '2 days ago',
    read: true,
  },
];

interface NotificationsScreenProps {
  onBack: () => void;
}

export default function NotificationsScreen({ onBack }: NotificationsScreenProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'job':
        return 'briefcase';
      case 'application':
        return 'document-text';
      case 'message':
        return 'chatbubble';
      default:
        return 'notifications';
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case 'job':
        return '#007BFF';
      case 'application':
        return '#10B981';
      case 'message':
        return '#F59E0B';
      default:
        return '#6B7280';
    }
  };

  return (
    <View className="flex-1 bg-[#0A0F1C]">
      <View className="bg-[#141A2A] px-4 py-4 flex-row items-center justify-between">
        <TouchableOpacity
          onPress={onBack}
          className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center"
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-lg font-semibold">Notifications</Text>
        <TouchableOpacity
          onPress={() => Alert.alert('Success', 'All notifications marked as read')}
          className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center"
        >
          <Ionicons name="checkmark-done-outline" size={20} color="white" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={mockNotifications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        renderItem={({ item, index }) => (
          <Animated.View entering={FadeIn.delay(index * 50)}>
            <TouchableOpacity
              className={`bg-[#141A2A] rounded-2xl p-4 flex-row gap-3 ${!item.read ? 'border-l-4 border-[#007BFF]' : ''
                }`}
            >
              <View
                className="w-12 h-12 rounded-full items-center justify-center"
                style={{ backgroundColor: `${getIconColor(item.type)}20` }}
              >
                <Ionicons name={getIcon(item.type) as any} size={24} color={getIconColor(item.type)} />
              </View>
              <View className="flex-1">
                <View className="flex-row items-start justify-between mb-1">
                  <Text className="text-white font-semibold flex-1">{item.title}</Text>
                  {!item.read && (
                    <View className="w-2 h-2 rounded-full bg-[#007BFF]" />
                  )}
                </View>
                <Text className="text-gray-400 text-sm mb-1">{item.message}</Text>
                <Text className="text-gray-500 text-xs">{item.time}</Text>
              </View>
            </TouchableOpacity>
          </Animated.View>
        )}
        ListEmptyComponent={
          <View className="py-12 items-center">
            <Ionicons name="notifications-off-outline" size={64} color="#6B7280" />
            <Text className="text-gray-400 mt-4">No notifications</Text>
          </View>
        }
      />
    </View>
  );
}
