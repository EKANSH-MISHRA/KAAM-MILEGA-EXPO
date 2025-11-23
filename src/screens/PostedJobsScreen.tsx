import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';

interface PostedJobsScreenProps {
    onBack: () => void;
    onNavigate: (screen: string) => void;
}

export default function PostedJobsScreen({ onBack, onNavigate }: PostedJobsScreenProps) {
    const postedJobs = [
        { id: '1', title: 'Frontend Developer', type: 'Full-time', applicants: 54, status: 'Active', postedDate: '2 days ago', salary: '₹8-12 LPA' },
        { id: '2', title: 'Backend Engineer', type: 'Contract', applicants: 31, status: 'Active', postedDate: '5 days ago', salary: '₹10-15 LPA' },
        { id: '3', title: 'UI/UX Designer', type: 'Full-time', applicants: 42, status: 'Active', postedDate: '1 week ago', salary: '₹6-10 LPA' },
        { id: '4', title: 'DevOps Engineer', type: 'Full-time', applicants: 28, status: 'Active', postedDate: '1 week ago', salary: '₹12-18 LPA' },
        { id: '5', title: 'Product Manager', type: 'Full-time', applicants: 36, status: 'Active', postedDate: '2 weeks ago', salary: '₹15-20 LPA' },
        { id: '6', title: 'Data Analyst', type: 'Full-time', applicants: 25, status: 'Active', postedDate: '2 weeks ago', salary: '₹7-11 LPA' },
        { id: '7', title: 'Mobile Developer', type: 'Full-time', applicants: 19, status: 'Closed', postedDate: '3 weeks ago', salary: '₹9-14 LPA' },
        { id: '8', title: 'HR Manager', type: 'Full-time', applicants: 22, status: 'Active', postedDate: '3 weeks ago', salary: '₹8-12 LPA' },
        { id: '9', title: 'Content Writer', type: 'Part-time', applicants: 15, status: 'Active', postedDate: '1 month ago', salary: '₹4-6 LPA' },
        { id: '10', title: 'Marketing Manager', type: 'Full-time', applicants: 33, status: 'Active', postedDate: '1 month ago', salary: '₹10-15 LPA' },
        { id: '11', title: 'Sales Executive', type: 'Full-time', applicants: 18, status: 'Closed', postedDate: '1 month ago', salary: '₹5-8 LPA' },
        { id: '12', title: 'Graphic Designer', type: 'Contract', applicants: 21, status: 'Active', postedDate: '1 month ago', salary: '₹5-8 LPA' },
    ];

    const activeJobs = postedJobs.filter(job => job.status === 'Active');
    const closedJobs = postedJobs.filter(job => job.status === 'Closed');

    const handleViewDetails = (jobId: string) => {
        // In a real app, you'd set the selected job context here
        onNavigate('job-details');
    };

    return (
        <View className="flex-1 bg-[#0A0F1C]">
            <View className="bg-[#141A2A] px-4 py-4 flex-row items-center justify-between">
                <TouchableOpacity onPress={onBack} className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center">
                    <Ionicons name="arrow-back" size={24} color="white" />
                </TouchableOpacity>
                <Text className="text-white text-lg font-semibold">Posted Jobs</Text>
                <View className="w-10" />
            </View>

            <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
                {/* Summary Cards */}
                <View className="flex-row gap-3 mb-4">
                    <Animated.View entering={FadeIn} className="flex-1 bg-[#141A2A] rounded-2xl p-4">
                        <Text className="text-gray-400 text-sm mb-1">Total Jobs</Text>
                        <Text className="text-white text-2xl font-bold">{postedJobs.length}</Text>
                    </Animated.View>
                    <Animated.View entering={FadeIn.delay(100)} className="flex-1 bg-[#141A2A] rounded-2xl p-4">
                        <Text className="text-gray-400 text-sm mb-1">Active</Text>
                        <Text className="text-[#00FFA3] text-2xl font-bold">{activeJobs.length}</Text>
                    </Animated.View>
                    <Animated.View entering={FadeIn.delay(200)} className="flex-1 bg-[#141A2A] rounded-2xl p-4">
                        <Text className="text-gray-400 text-sm mb-1">Closed</Text>
                        <Text className="text-gray-400 text-2xl font-bold">{closedJobs.length}</Text>
                    </Animated.View>
                </View>

                {/* Active Jobs */}
                <Animated.View entering={FadeIn.delay(300)} className="mb-4">
                    <Text className="text-white font-bold text-lg mb-3">Active Jobs ({activeJobs.length})</Text>
                    <View className="space-y-3">
                        {activeJobs.map((job, index) => (
                            <Animated.View key={job.id} entering={FadeIn.delay(350 + index * 50)} className="bg-[#141A2A] rounded-2xl p-4">
                                <View className="flex-row items-start justify-between mb-2">
                                    <View className="flex-1">
                                        <Text className="text-white font-semibold text-base mb-1">{job.title}</Text>
                                        <View className="flex-row items-center gap-2 mb-2">
                                            <View className="bg-[#007BFF]/10 px-2 py-1 rounded-md">
                                                <Text className="text-[#007BFF] text-xs">{job.type}</Text>
                                            </View>
                                            <View className="bg-[#00FFA3]/10 px-2 py-1 rounded-md">
                                                <Text className="text-[#00FFA3] text-xs">{job.status}</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View className="items-end">
                                        <Text className="text-[#00D9FF] font-bold text-lg">{job.applicants}</Text>
                                        <Text className="text-gray-400 text-xs">applicants</Text>
                                    </View>
                                </View>
                                <View className="flex-row items-center justify-between">
                                    <View className="flex-row items-center gap-4">
                                        <View className="flex-row items-center gap-1">
                                            <Ionicons name="cash-outline" size={14} color="#6B7280" />
                                            <Text className="text-gray-400 text-sm">{job.salary}</Text>
                                        </View>
                                        <View className="flex-row items-center gap-1">
                                            <Ionicons name="time-outline" size={14} color="#6B7280" />
                                            <Text className="text-gray-400 text-sm">{job.postedDate}</Text>
                                        </View>
                                    </View>
                                    <TouchableOpacity
                                        onPress={() => handleViewDetails(job.id)}
                                        className="bg-[#007BFF]/10 px-3 py-1.5 rounded-lg"
                                    >
                                        <Text className="text-[#007BFF] text-sm font-semibold">View Details</Text>
                                    </TouchableOpacity>
                                </View>
                            </Animated.View>
                        ))}
                    </View>
                </Animated.View>

                {/* Closed Jobs */}
                {closedJobs.length > 0 && (
                    <Animated.View entering={FadeIn.delay(400)} className="mb-4">
                        <Text className="text-white font-bold text-lg mb-3">Closed Jobs ({closedJobs.length})</Text>
                        <View className="space-y-3">
                            {closedJobs.map((job, index) => (
                                <Animated.View key={job.id} entering={FadeIn.delay(450 + index * 50)} className="bg-[#141A2A] rounded-2xl p-4 opacity-70">
                                    <View className="flex-row items-start justify-between mb-2">
                                        <View className="flex-1">
                                            <Text className="text-white font-semibold text-base mb-1">{job.title}</Text>
                                            <View className="flex-row items-center gap-2 mb-2">
                                                <View className="bg-[#007BFF]/10 px-2 py-1 rounded-md">
                                                    <Text className="text-[#007BFF] text-xs">{job.type}</Text>
                                                </View>
                                                <View className="bg-gray-700 px-2 py-1 rounded-md">
                                                    <Text className="text-gray-400 text-xs">{job.status}</Text>
                                                </View>
                                            </View>
                                        </View>
                                        <View className="items-end">
                                            <Text className="text-gray-400 font-bold text-lg">{job.applicants}</Text>
                                            <Text className="text-gray-500 text-xs">applicants</Text>
                                        </View>
                                    </View>
                                    <View className="flex-row items-center gap-4">
                                        <View className="flex-row items-center gap-1">
                                            <Ionicons name="cash-outline" size={14} color="#6B7280" />
                                            <Text className="text-gray-400 text-sm">{job.salary}</Text>
                                        </View>
                                        <View className="flex-row items-center gap-1">
                                            <Ionicons name="time-outline" size={14} color="#6B7280" />
                                            <Text className="text-gray-400 text-sm">{job.postedDate}</Text>
                                        </View>
                                    </View>
                                </Animated.View>
                            ))}
                        </View>
                    </Animated.View>
                )}
            </ScrollView>
        </View>
    );
}
