import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import Toast from 'react-native-toast-message';
import { mockJobSeekers, JobSeeker } from '../data/mockData';

interface CompanyDashboardScreenProps {
  userName: string;
  companyLogo?: string;
  onJobSeekerSelect?: (jobSeeker: JobSeeker) => void;
  onNavigate?: (screen: string) => void;
  onLogout?: () => void;
}

export default function CompanyDashboardScreen({ userName, companyLogo, onJobSeekerSelect, onNavigate, onLogout }: CompanyDashboardScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [savedProfiles, setSavedProfiles] = useState<string[]>([]);

  const handleHeaderClick = () => {
    Alert.alert(
      'Profile Options',
      'What would you like to do?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Edit Profile',
          onPress: () => onNavigate?.('edit-company-profile'),
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => onLogout?.(),
        },
      ]
    );
  };

  const handleMetricClick = (metricId: string) => {
    const screenMap: { [key: string]: string } = {
      jobs: 'posted-jobs',
      apps: 'applications',
      interviews: 'interviews',
      hires: 'hires',
    };
    onNavigate?.(screenMap[metricId]);
  };

  const handleActionClick = (actionId: string) => {
    switch (actionId) {
      case 'post':
        onNavigate?.('post-job');
        break;
      case 'manage':
        onNavigate?.('manage-jobs');
        break;
      case 'pipeline':
        onNavigate?.('applications');
        break;
    }
  };

  const handleContactJobSeeker = (jobSeeker: JobSeeker) => {
    Alert.alert(
      'Contact Candidate',
      `How would you like to contact ${jobSeeker.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Call',
          onPress: () => {
            if (jobSeeker.phone) {
              Toast.show({
                type: 'success',
                text1: 'Opening Dialer',
                text2: `Calling ${jobSeeker.name}...`,
              });
            }
          },
        },
        {
          text: 'Email',
          onPress: () => {
            if (jobSeeker.email) {
              Toast.show({
                type: 'success',
                text1: 'Opening Email',
                text2: `Composing email to ${jobSeeker.name}...`,
              });
            }
          },
        },
      ]
    );
  };

  const handleSettings = () => {
    onNavigate?.('settings');
  };

  const handleNotifications = () => {
    onNavigate?.('notifications');
  };

  const metrics = [
    { id: 'jobs', label: 'Posted Jobs', value: 12, icon: 'briefcase', color: '#007BFF' },
    { id: 'apps', label: 'Applications', value: 248, icon: 'people', color: '#00D9FF' },
    { id: 'interviews', label: 'Interviews', value: 18, icon: 'chatbubbles', color: '#00FFA3' },
    { id: 'hires', label: 'Hires', value: 6, icon: 'medal', color: '#FF6B00' },
  ];

  const actions = [
    { id: 'post', label: 'Post Job', icon: 'add-circle', color: '#007BFF' },
    { id: 'manage', label: 'Manage Jobs', icon: 'construct', color: '#00D9FF' },
    { id: 'pipeline', label: 'View Applications', icon: 'document-text', color: '#00FFA3' },
  ];

  const filteredJobSeekers = mockJobSeekers.filter(seeker =>
    seeker.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    seeker.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    seeker.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'Available': return '#00FFA3';
      case 'Busy': return '#FFB800';
      case 'Not Available': return '#FF6B6B';
      default: return '#6B7280';
    }
  };

  return (
    <View className="flex-1 bg-[#0A0F1C]">
      <LinearGradient colors={["#0A0F1C", "#0A0F1C"]} className="px-4 pt-10 pb-4">
        <View className="flex-row items-center justify-between mb-4">
          <TouchableOpacity onPress={handleHeaderClick} className="flex-row items-center gap-3">
            <View className="w-12 h-12 rounded-xl bg-[#141A2A] items-center justify-center overflow-hidden">
              {companyLogo ? (
                <Image source={{ uri: companyLogo }} style={{ width: 48, height: 48 }} resizeMode="cover" />
              ) : (
                <Ionicons name="business" size={24} color="#6B7280" />
              )}
            </View>
            <View>
              <Text className="text-white text-lg font-semibold">Welcome</Text>
              <Text className="text-gray-400 text-sm">{userName}</Text>
            </View>
          </TouchableOpacity>
          <View className="flex-row gap-2">
            <TouchableOpacity onPress={handleNotifications} className="w-10 h-10 rounded-full bg-[#141A2A] items-center justify-center">
              <Ionicons name="notifications" size={20} color="#6B7280" />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleSettings} className="w-10 h-10 rounded-full bg-[#141A2A] items-center justify-center">
              <Ionicons name="settings" size={20} color="#6B7280" />
            </TouchableOpacity>
          </View>
        </View>

        <View className="flex-row flex-wrap justify-between gap-3">
          {metrics.map((m, index) => (
            <Animated.View key={m.id} entering={FadeIn.delay(index * 100)} style={{ width: '48%' }}>
              <TouchableOpacity onPress={() => handleMetricClick(m.id)} className="bg-[#141A2A] rounded-2xl p-4">
                <View className="flex-row items-center justify-between mb-2">
                  <View className="w-10 h-10 rounded-xl items-center justify-center" style={{ backgroundColor: `${m.color}20` }}>
                    <Ionicons name={m.icon as any} size={20} color={m.color} />
                  </View>
                  <Text className="text-white text-xl font-bold">{m.value}</Text>
                </View>
                <Text className="text-gray-400 text-sm">{m.label}</Text>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>
      </LinearGradient>

      <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeIn} className="bg-[#141A2A] rounded-2xl p-4 mb-4">
          <Text className="text-white mb-3 font-semibold">Quick Actions</Text>
          <View className="flex-row gap-3">
            {actions.map((a) => (
              <TouchableOpacity key={a.id} onPress={() => handleActionClick(a.id)} className="flex-1 bg-[#0A0F1C] rounded-xl p-4 items-center gap-2">
                <View className="w-10 h-10 rounded-xl items-center justify-center" style={{ backgroundColor: `${a.color}20` }}>
                  <Ionicons name={a.icon as any} size={20} color={a.color} />
                </View>
                <Text className="text-white text-sm">{a.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        <Animated.View entering={FadeIn.delay(100)} className="bg-[#141A2A] rounded-2xl p-4 mb-4">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-white font-semibold">Job Seeker Profiles</Text>
            <Text className="text-gray-400 text-sm">{filteredJobSeekers.length} candidates</Text>
          </View>

          <View className="bg-[#0A0F1C] rounded-xl p-3 flex-row items-center gap-2 mb-4">
            <Ionicons name="search" size={20} color="#6B7280" />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search by name, role, or skills..."
              placeholderTextColor="#6B7280"
              className="flex-1 text-white"
            />
          </View>

          <View className="space-y-3">
            {filteredJobSeekers.map((seeker, index) => (
              <Animated.View key={seeker.id} entering={FadeIn.delay(index * 50)}>
                <TouchableOpacity
                  onPress={() => onJobSeekerSelect?.(seeker)}
                  className="bg-[#0A0F1C] rounded-xl p-4"
                >
                  <View className="flex-row gap-3">
                    <View className="w-16 h-16 rounded-full bg-[#141A2A] items-center justify-center overflow-hidden">
                      {seeker.profileImage ? (
                        <Image source={{ uri: seeker.profileImage }} style={{ width: 64, height: 64 }} />
                      ) : (
                        <Ionicons name="person" size={28} color="#6B7280" />
                      )}
                    </View>

                    <View className="flex-1">
                      <View className="flex-row items-center justify-between mb-1">
                        <Text className="text-white font-semibold text-base">{seeker.name}</Text>
                        <View className="flex-row items-center gap-1">
                          <Ionicons name="star" size={14} color="#FFB800" />
                          <Text className="text-[#FFB800] text-sm font-semibold">{seeker.rating}</Text>
                        </View>
                      </View>

                      <Text className="text-gray-400 text-sm mb-1">{seeker.title}</Text>

                      <View className="flex-row items-center gap-3 mb-2">
                        <View className="flex-row items-center gap-1">
                          <Ionicons name="location" size={12} color="#6B7280" />
                          <Text className="text-gray-500 text-xs">{seeker.location}</Text>
                        </View>
                        <View className="flex-row items-center gap-1">
                          <Ionicons name="briefcase" size={12} color="#6B7280" />
                          <Text className="text-gray-500 text-xs">{seeker.experience}</Text>
                        </View>
                      </View>

                      <View className="flex-row flex-wrap gap-2 mb-2">
                        {seeker.skills.slice(0, 3).map((skill, idx) => (
                          <View key={idx} className="bg-[#007BFF]/10 px-2 py-1 rounded-md">
                            <Text className="text-[#007BFF] text-xs">{skill}</Text>
                          </View>
                        ))}
                        {seeker.skills.length > 3 && (
                          <View className="bg-[#141A2A] px-2 py-1 rounded-md">
                            <Text className="text-gray-400 text-xs">+{seeker.skills.length - 3}</Text>
                          </View>
                        )}
                      </View>

                      <View className="flex-row items-center justify-between">
                        <View className="flex-row items-center gap-1">
                          <View
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: getAvailabilityColor(seeker.availability) }}
                          />
                          <Text className="text-gray-400 text-xs">{seeker.availability}</Text>
                        </View>
                        <Text className="text-[#00D9FF] text-xs font-semibold">{seeker.expectedSalary}</Text>
                      </View>
                    </View>
                  </View>

                  <View className="flex-row gap-2 mt-3">
                    <TouchableOpacity onPress={() => onJobSeekerSelect?.(seeker)} className="flex-1 bg-[#007BFF] py-2 rounded-lg items-center">
                      <Text className="text-white text-sm font-semibold">View Profile</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleContactJobSeeker(seeker)} className="flex-1 bg-[#007BFF]/10 border border-[#007BFF]/30 py-2 rounded-lg items-center">
                      <Text className="text-[#007BFF] text-sm font-semibold">Contact</Text>
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}