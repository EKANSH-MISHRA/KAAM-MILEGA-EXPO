import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, FlatList, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { Job, mockJobs, services } from '../data/mockData';

interface DashboardScreenProps {
  userName: string;
  userRole: string;
  onNavigate: (screen: string) => void;
  onJobSelect: (job: Job) => void;
}

export default function DashboardScreen({
  userName,
  userRole,
  onNavigate,
  onJobSelect,
}: DashboardScreenProps) {
  const { user, applyForJob } = useAuth();
  const [activeTab, setActiveTab] = useState<'jobs' | 'services'>('jobs');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredJobs = mockJobs.filter(
    (job) =>
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredServices = services.filter((service) =>
    service.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleApply = async (jobId: string) => {
    if (user?.appliedJobs?.includes(jobId)) {
      Alert.alert('Already Applied', 'You have already applied for this job.');
      return;
    }
    await applyForJob(jobId);
    Alert.alert('Success', 'Applied successfully!');
  };

  const renderJobItem = ({ item, index }: { item: Job; index: number }) => {
    const isApplied = user?.appliedJobs?.includes(item.id);
    return (
      <Animated.View entering={FadeIn.delay(index * 100)}>
        <TouchableOpacity
          onPress={() => onJobSelect(item)}
          className="w-full bg-[#141A2A] rounded-2xl p-4 mb-3"
        >
          <View className="flex-row items-start justify-between mb-2">
            <View className="flex-1">
              <Text className="text-white mb-1 font-semibold text-lg">{item.title}</Text>
              <Text className="text-gray-400 text-sm">{item.company}</Text>
            </View>
            <View className="bg-[#007BFF]/10 px-3 py-1 rounded-full">
              <Text className="text-[#007BFF] text-sm">{item.type}</Text>
            </View>
          </View>
          <View className="flex-row items-center gap-4 mb-2">
            <View className="flex-row items-center gap-1">
              <Ionicons name="location" size={16} color="#6B7280" />
              <Text className="text-gray-400 text-sm">{item.location}</Text>
            </View>
            <Text className="text-[#007BFF] text-sm">{item.salary}</Text>
          </View>

          <View className="flex-row items-center justify-between mt-2">
            <Text className="text-xs text-gray-500">Posted {item.postedDate}</Text>
            <TouchableOpacity
              onPress={() => handleApply(item.id)}
              disabled={isApplied}
              className={`px-4 py-2 rounded-xl ${isApplied ? 'bg-green-500/20' : 'bg-[#007BFF]'
                }`}
            >
              <Text className={`${isApplied ? 'text-green-500' : 'text-white'} font-semibold text-sm`}>
                {isApplied ? 'Applied' : 'Apply Now'}
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const renderServiceItem = ({ item, index }: { item: string; index: number }) => (
    <Animated.View entering={FadeIn.delay(index * 100)}>
      <TouchableOpacity
        onPress={() => {
          onNavigate('services');
        }}
        className="w-full bg-[#141A2A] rounded-2xl p-4 mb-3 flex-row items-center justify-between"
      >
        <View className="flex-row items-center gap-3">
          <View className="w-12 h-12 rounded-xl bg-[#007BFF]/10 items-center justify-center">
            <Ionicons name="build" size={24} color="#007BFF" />
          </View>
          <View>
            <Text className="text-white mb-1 font-semibold">{item}</Text>
            <Text className="text-gray-400 text-sm">50+ providers nearby</Text>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#6B7280" />
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <View className="flex-1 bg-[#0A0F1C]">
      <SafeAreaView edges={['top']} className="flex-1">
        <LinearGradient
          colors={['#141A2A', '#0A0F1C']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          className="px-4 pb-4"
        >
          <View className="flex-row items-center justify-between mb-4 pt-2">
            <View className="flex-row items-center gap-3">
              <TouchableOpacity
                onPress={() => onNavigate('profile')}
                className="w-10 h-10 rounded-full bg-[#007BFF] items-center justify-center"
              >
                <Ionicons name="person" size={20} color="white" />
              </TouchableOpacity>
              <View>
                <Text className="text-gray-400 text-sm">Welcome back,</Text>
                <Text className="text-white font-semibold">{userName}</Text>
              </View>
            </View>
            <View className="flex-row items-center gap-2">
              <TouchableOpacity
                onPress={() => onNavigate('notifications')}
                className="w-10 h-10 rounded-full bg-[#141A2A] items-center justify-center relative"
              >
                <Ionicons name="notifications" size={20} color="#6B7280" />
                <View className="absolute top-1 right-1 w-2 h-2 bg-[#007BFF] rounded-full" />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => onNavigate('sidebar')}
                className="w-10 h-10 rounded-full bg-[#141A2A] items-center justify-center"
              >
                <Ionicons name="menu" size={20} color="#6B7280" />
              </TouchableOpacity>
            </View>
          </View>

          <View className="bg-[#141A2A] rounded-2xl p-3 flex-row items-center gap-3 mb-4">
            <Ionicons name="search" size={20} color="#6B7280" />
            <TextInput
              placeholder="Search jobs, services..."
              placeholderTextColor="#6B7280"
              value={searchQuery}
              onChangeText={setSearchQuery}
              className="flex-1 text-white"
            />
            <TouchableOpacity
              onPress={() => onNavigate('map')}
              className="p-2 bg-[#007BFF] rounded-xl"
            >
              <Ionicons name="location" size={16} color="white" />
            </TouchableOpacity>
          </View>

          <View className="flex-row gap-2">
            <TouchableOpacity
              onPress={() => setActiveTab('jobs')}
              className={`flex-1 py-3 rounded-t-2xl flex-row items-center justify-center gap-2 ${activeTab === 'jobs' ? 'bg-[#0A0F1C]' : 'bg-transparent'
                }`}
            >
              <Ionicons
                name="briefcase"
                size={16}
                color={activeTab === 'jobs' ? 'white' : '#6B7280'}
              />
              <Text className={activeTab === 'jobs' ? 'text-white font-semibold' : 'text-gray-400'}>
                Jobs
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setActiveTab('services')}
              className={`flex-1 py-3 rounded-t-2xl flex-row items-center justify-center gap-2 ${activeTab === 'services' ? 'bg-[#0A0F1C]' : 'bg-transparent'
                }`}
            >
              <Ionicons
                name="build"
                size={16}
                color={activeTab === 'services' ? 'white' : '#6B7280'}
              />
              <Text className={activeTab === 'services' ? 'text-white font-semibold' : 'text-gray-400'}>
                Services
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        <ScrollView className="flex-1 px-4 py-4">
          {activeTab === 'jobs' ? (
            <FlatList
              data={filteredJobs}
              renderItem={renderJobItem}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              ListEmptyComponent={
                <View className="py-8 items-center">
                  <Text className="text-gray-400">No jobs found</Text>
                </View>
              }
              ListFooterComponent={
                filteredJobs.length > 0 ? (
                  <TouchableOpacity
                    onPress={() => onNavigate('all-jobs')}
                    className="mt-3 bg-[#007BFF]/10 border border-[#007BFF]/30 rounded-2xl p-4 items-center"
                  >
                    <Text className="text-[#007BFF] font-semibold">View All Jobs</Text>
                  </TouchableOpacity>
                ) : null
              }
            />
          ) : (
            <>
              <TouchableOpacity
                onPress={() => onNavigate('services')}
                className="mb-3 bg-[#007BFF]/10 border border-[#007BFF]/30 rounded-2xl p-4 items-center"
              >
                <Text className="text-[#007BFF] font-semibold">View All Services</Text>
              </TouchableOpacity>
              <FlatList
                data={filteredServices.slice(0, 8)}
                renderItem={renderServiceItem}
                keyExtractor={(item) => item}
                scrollEnabled={false}
                ListEmptyComponent={
                  <View className="py-8 items-center">
                    <Text className="text-gray-400">No services found</Text>
                  </View>
                }
              />
            </>
          )}
        </ScrollView>

        {userRole === 'company' && (
          <TouchableOpacity
            onPress={() => onNavigate('post-job')}
            className="absolute bottom-6 right-6 w-14 h-14 bg-[#007BFF] rounded-full items-center justify-center shadow-lg"
            style={{ shadowColor: '#007BFF', shadowOpacity: 0.3, elevation: 10 }}
          >
            <Ionicons name="add" size={24} color="white" />
          </TouchableOpacity>
        )}
      </SafeAreaView>
    </View>
  );
}

