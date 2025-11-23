import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import { JobSeeker } from '../data/mockData';

interface ApplicationsScreenProps {
    onBack: () => void;
    onNavigate: (screen: string) => void;
    onJobSeekerSelect: (jobSeeker: JobSeeker) => void;
}

export default function ApplicationsScreen({ onBack, onNavigate, onJobSeekerSelect }: ApplicationsScreenProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [filter, setFilter] = useState<'all' | 'pending' | 'reviewed' | 'shortlisted' | 'rejected'>('all');

    const applications = [
        { id: '1', candidateName: 'Rahul Sharma', position: 'Frontend Developer', appliedDate: '2 days ago', status: 'Pending', experience: '3 years', rating: 4.5 },
        { id: '2', candidateName: 'Priya Patel', position: 'UI/UX Designer', appliedDate: '1 day ago', status: 'Reviewed', experience: '4 years', rating: 4.8 },
        { id: '3', candidateName: 'Amit Kumar', position: 'Backend Developer', appliedDate: '3 days ago', status: 'Rejected', experience: '2 years', rating: 4.2 },
        { id: '4', candidateName: 'Sneha Reddy', position: 'Frontend Developer', appliedDate: '5 days ago', status: 'Shortlisted', experience: '3 years', rating: 4.6 },
        { id: '5', candidateName: 'Vikram Singh', position: 'DevOps Engineer', appliedDate: '1 week ago', status: 'Pending', experience: '5 years', rating: 4.8 },
        { id: '6', candidateName: 'Anjali Mehta', position: 'Data Analyst', appliedDate: '1 week ago', status: 'Reviewed', experience: '3 years', rating: 4.5 },
        { id: '7', candidateName: 'Karan Verma', position: 'Backend Engineer', appliedDate: '1 week ago', status: 'Rejected', experience: '4 years', rating: 4.7 },
        { id: '8', candidateName: 'Neha Gupta', position: 'Content Writer', appliedDate: '2 weeks ago', status: 'Shortlisted', experience: '2 years', rating: 4.4 },
    ];

    const filteredApplications = applications.filter(app => {
        const matchesFilter = filter === 'all' || app.status.toLowerCase() === filter;
        const matchesSearch = app.candidateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            app.position.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Shortlisted': return '#00FFA3';
            case 'Reviewed': return '#00D9FF';
            case 'Pending': return '#FFB800';
            case 'Rejected': return '#FF6B6B';
            default: return '#6B7280';
        }
    };

    const statusCounts = {
        all: applications.length,
        pending: applications.filter(a => a.status === 'Pending').length,
        reviewed: applications.filter(a => a.status === 'Reviewed').length,
        shortlisted: applications.filter(a => a.status === 'Shortlisted').length,
        rejected: applications.filter(a => a.status === 'Rejected').length,
    };

    const handleViewProfile = (app: any) => {
        // Map application data to JobSeeker format
        const jobSeeker: JobSeeker = {
            id: app.id,
            name: app.candidateName,
            title: app.position,
            experience: app.experience,
            skills: ['React Native', 'TypeScript', 'Node.js'], // Mock skills
            location: 'Bangalore, India', // Mock location
            availability: 'Available',
            rating: app.rating,
            bio: `Experienced ${app.position} with ${app.experience} of experience.`,
            email: 'candidate@example.com',
            phone: '+91 98765 43210',
            expectedSalary: '₹12-15 LPA',
            education: 'B.Tech in Computer Science',
            certifications: ['AWS Certified Developer'],
        };
        onJobSeekerSelect(jobSeeker);
        onNavigate('job-seeker-details');
    };

    const handleUpdateStatus = (appId: string, currentStatus: string) => {
        Alert.alert(
            'Update Application Status',
            'Choose a new status for this application:',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Shortlist', onPress: () => console.log(`Shortlist ${appId}`) },
                { text: 'Reject', style: 'destructive', onPress: () => console.log(`Reject ${appId}`) },
            ]
        );
    };

    return (
        <View className="flex-1 bg-[#0A0F1C]">
            <View className="bg-[#141A2A] px-4 py-4 flex-row items-center justify-between">
                <TouchableOpacity onPress={onBack} className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center">
                    <Ionicons name="arrow-back" size={24} color="white" />
                </TouchableOpacity>
                <Text className="text-white text-lg font-semibold">Applications Received</Text>
                <View className="w-10" />
            </View>

            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                {/* Search Bar */}
                <View className="px-4 py-4">
                    <View className="bg-[#141A2A] rounded-xl p-3 flex-row items-center gap-2">
                        <Ionicons name="search" size={20} color="#6B7280" />
                        <TextInput
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            placeholder="Search candidates or positions..."
                            placeholderTextColor="#6B7280"
                            className="flex-1 text-white"
                        />
                    </View>
                </View>

                {/* Filter Tabs */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-4 mb-4">
                    <View className="flex-row gap-2">
                        {(['all', 'pending', 'reviewed', 'shortlisted', 'rejected'] as const).map((status) => (
                            <TouchableOpacity
                                key={status}
                                onPress={() => setFilter(status)}
                                className={`px-4 py-2 rounded-lg ${filter === status ? 'bg-[#007BFF]' : 'bg-[#141A2A]'}`}
                            >
                                <Text className={`${filter === status ? 'text-white' : 'text-gray-400'} font-semibold capitalize`}>
                                    {status} ({statusCounts[status]})
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </ScrollView>

                {/* Applications List */}
                <View className="px-4 pb-4">
                    <Text className="text-white font-bold text-lg mb-3">
                        {filteredApplications.length} Application{filteredApplications.length !== 1 ? 's' : ''} Received
                    </Text>
                    <View className="space-y-3">
                        {filteredApplications.map((app, index) => (
                            <Animated.View key={app.id} entering={FadeIn.delay(index * 50)} className="bg-[#141A2A] rounded-2xl p-4">
                                <View className="flex-row items-start justify-between mb-3">
                                    <View className="flex-1">
                                        <Text className="text-white font-semibold text-base mb-1">{app.candidateName}</Text>
                                        <Text className="text-gray-400 text-sm mb-2">Applied for: {app.position}</Text>
                                        <View className="flex-row items-center gap-3">
                                            <View className="flex-row items-center gap-1">
                                                <Ionicons name="briefcase-outline" size={14} color="#6B7280" />
                                                <Text className="text-gray-400 text-xs">{app.experience}</Text>
                                            </View>
                                            <View className="flex-row items-center gap-1">
                                                <Ionicons name="star" size={14} color="#FFB800" />
                                                <Text className="text-[#FFB800] text-xs font-semibold">{app.rating}</Text>
                                            </View>
                                            <View className="flex-row items-center gap-1">
                                                <Ionicons name="time-outline" size={14} color="#6B7280" />
                                                <Text className="text-gray-400 text-xs">{app.appliedDate}</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View className="px-3 py-1.5 rounded-lg" style={{ backgroundColor: `${getStatusColor(app.status)}20` }}>
                                        <Text style={{ color: getStatusColor(app.status) }} className="text-xs font-semibold">
                                            {app.status}
                                        </Text>
                                    </View>
                                </View>

                                <View className="flex-row gap-2 mt-2">
                                    <TouchableOpacity
                                        onPress={() => handleViewProfile(app)}
                                        className="flex-1 bg-[#007BFF] py-2 rounded-lg items-center"
                                    >
                                        <Text className="text-white text-sm font-semibold">View Profile</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        onPress={() => handleUpdateStatus(app.id, app.status)}
                                        className="flex-1 bg-[#141A2A] border border-gray-700 py-2 rounded-lg items-center"
                                    >
                                        <Text className="text-gray-300 text-sm font-semibold">Update Status</Text>
                                    </TouchableOpacity>
                                </View>
                            </Animated.View>
                        ))}
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}
