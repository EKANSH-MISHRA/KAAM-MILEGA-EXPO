import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn, useAnimatedStyle, withTiming } from 'react-native-reanimated';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  description: string;
  requirements: string[];
  postedDate: string;
}

const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Frontend Developer',
    company: 'Tech Solutions Inc',
    location: 'Mumbai, Maharashtra',
    salary: '₹8-12 LPA',
    type: 'Full-time',
    description: 'Looking for React developer',
    requirements: ['React', 'TypeScript', 'Tailwind'],
    postedDate: '2 days ago',
  },
  {
    id: '2',
    title: 'Graphic Designer',
    company: 'Creative Studio',
    location: 'Delhi, India',
    salary: '₹5-8 LPA',
    type: 'Full-time',
    description: 'Need experienced designer',
    requirements: ['Figma', 'Photoshop', 'Illustrator'],
    postedDate: '1 week ago',
  },
  {
    id: '3',
    title: 'Marketing Manager',
    company: 'Brand Builders',
    location: 'Bangalore, Karnataka',
    salary: '₹10-15 LPA',
    type: 'Full-time',
    description: 'Lead marketing team',
    requirements: ['5+ years exp', 'Digital Marketing', 'Team Management'],
    postedDate: '3 days ago',
  },
  {
    id: '4',
    title: 'Backend Developer',
    company: 'DataTech Corp',
    location: 'Pune, Maharashtra',
    salary: '₹9-14 LPA',
    type: 'Full-time',
    description: 'Node.js backend developer needed',
    requirements: ['Node.js', 'MongoDB', 'Express'],
    postedDate: '4 days ago',
  },
  {
    id: '5',
    title: 'UI/UX Designer',
    company: 'Design Hub',
    location: 'Mumbai, Maharashtra',
    salary: '₹6-10 LPA',
    type: 'Full-time',
    description: 'Creative UI/UX designer wanted',
    requirements: ['Figma', 'Sketch', 'User Research'],
    postedDate: '5 days ago',
  },
  {
    id: '6',
    title: 'Data Analyst',
    company: 'Analytics Pro',
    location: 'Hyderabad, Telangana',
    salary: '₹7-11 LPA',
    type: 'Full-time',
    description: 'Data analysis and visualization expert',
    requirements: ['Python', 'SQL', 'Tableau'],
    postedDate: '1 week ago',
  },
  {
    id: '7',
    title: 'DevOps Engineer',
    company: 'Cloud Systems',
    location: 'Bangalore, Karnataka',
    salary: '₹12-18 LPA',
    type: 'Full-time',
    description: 'Experienced DevOps engineer',
    requirements: ['AWS', 'Docker', 'Kubernetes'],
    postedDate: '3 days ago',
  },
  {
    id: '8',
    title: 'Content Writer',
    company: 'Media House',
    location: 'Delhi, India',
    salary: '₹4-6 LPA',
    type: 'Full-time',
    description: 'Creative content writer',
    requirements: ['SEO', 'Blog Writing', 'Research'],
    postedDate: '2 days ago',
  },
  {
    id: '9',
    title: 'Sales Executive',
    company: 'Sales Masters',
    location: 'Mumbai, Maharashtra',
    salary: '₹3-5 LPA + Incentives',
    type: 'Full-time',
    description: 'Dynamic sales professional needed',
    requirements: ['Communication', 'Sales Experience', 'Client Management'],
    postedDate: '1 day ago',
  },
  {
    id: '10',
    title: 'HR Manager',
    company: 'People First',
    location: 'Pune, Maharashtra',
    salary: '₹8-12 LPA',
    type: 'Full-time',
    description: 'HR manager for growing company',
    requirements: ['HR Management', 'Recruitment', 'Employee Relations'],
    postedDate: '6 days ago',
  },
];

interface AllJobsScreenProps {
  onJobSelect: (job: Job) => void;
  onBack: () => void;
}

export default function AllJobsScreen({ onJobSelect, onBack }: AllJobsScreenProps) {
  const [showFilters, setShowFilters] = useState(false);
  const filters = ['Full-time', 'Part-time', 'Remote', 'Onsite'];

  const height = useAnimatedStyle(() => ({
    height: withTiming(showFilters ? 60 : 0),
    opacity: withTiming(showFilters ? 1 : 0),
  }));

  return (
    <View className="flex-1 bg-[#0A0F1C]">
      <View className="bg-[#141A2A] px-4 py-4 flex-row items-center justify-between">
        <TouchableOpacity
          onPress={onBack}
          className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center"
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-lg font-semibold">All Jobs</Text>
        <TouchableOpacity
          onPress={() => setShowFilters(!showFilters)}
          className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center"
        >
          <Ionicons name="filter" size={20} color="white" />
        </TouchableOpacity>
      </View>

      <Animated.View
        style={[height, { overflow: 'hidden' }]}
        className="bg-[#141A2A] px-4 py-3"
      >
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row gap-2">
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              className="px-4 py-2 bg-[#0A0F1C] rounded-full"
            >
              <Text className="text-gray-400 text-sm">{filter}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Animated.View>

      <FlatList
        data={mockJobs}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        renderItem={({ item, index }) => (
          <Animated.View entering={FadeIn.delay(index * 100)}>
            <TouchableOpacity
              onPress={() => onJobSelect(item)}
              className="w-full bg-[#141A2A] rounded-2xl p-4"
            >
              <View className="flex-row items-start justify-between mb-2">
                <View className="flex-row gap-3 flex-1">
                  <View className="w-12 h-12 rounded-xl bg-[#007BFF]/10 items-center justify-center">
                    <Ionicons name="briefcase" size={24} color="#007BFF" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-white mb-1 font-semibold">{item.title}</Text>
                    <Text className="text-gray-400 text-sm">{item.company}</Text>
                  </View>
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
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[#007BFF] text-sm">{item.salary}</Text>
                <Text className="text-xs text-gray-500">Posted {item.postedDate}</Text>
              </View>
            </TouchableOpacity>
          </Animated.View>
        )}
      />
    </View>
  );
}

