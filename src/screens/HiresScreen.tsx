import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import { JobSeeker } from '../data/mockData';

interface HiresScreenProps {
    onBack: () => void;
    onNavigate: (screen: string) => void;
    onJobSeekerSelect: (jobSeeker: JobSeeker) => void;
}

export default function HiresScreen({ onBack, onNavigate, onJobSeekerSelect }: HiresScreenProps) {
    const hires = [
        { id: '1', name: 'Arjun Singh', position: 'Senior React Developer', department: 'Engineering', joinedDate: '1 week ago', status: 'Onboarding', salary: '₹18 LPA' },
        { id: '2', name: 'Meera Reddy', position: 'Product Designer', department: 'Design', joinedDate: '2 weeks ago', status: 'Active', salary: '₹12 LPA' },
        { id: '3', name: 'Kabir Khan', position: 'Marketing Lead', department: 'Marketing', joinedDate: '1 month ago', status: 'Active', salary: '₹15 LPA' },
        { id: '4', name: 'Zara Ahmed', position: 'HR Executive', department: 'HR', joinedDate: '1 month ago', status: 'Active', salary: '₹8 LPA' },
    ];

    const departments = [...new Set(hires.map(h => h.department))];

    const handleViewDetails = (hire: any) => {
        // Map hire data to JobSeeker format
        const jobSeeker: JobSeeker = {
            id: hire.id,
            name: hire.name,
            title: hire.position,
            experience: 'N/A', // Mock data
            skills: [], // Mock data
            location: 'Bangalore, India', // Mock location
            availability: 'Not Available',
            rating: 5.0,
            bio: `Hired as ${hire.position} in ${hire.department} department.`,
            email: 'employee@company.com',
            phone: '+91 98765 43210',
            expectedSalary: hire.salary,
            education: 'N/A',
            certifications: [],
        };
        onJobSeekerSelect(jobSeeker);
        onNavigate('job-seeker-details');
    };

    return (
        <View className="flex-1 bg-[#0A0F1C]">
            <View className="bg-[#141A2A] px-4 py-4 flex-row items-center justify-between">
                <TouchableOpacity onPress={onBack} className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center">
                    <Ionicons name="arrow-back" size={24} color="white" />
                </TouchableOpacity>
                <Text className="text-white text-lg font-semibold">Hires</Text>
                <View className="w-10" />
            </View>

            <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
                {/* Summary Cards */}
                <View className="flex-row gap-3 mb-4">
                    <Animated.View entering={FadeIn} className="flex-1 bg-[#141A2A] rounded-2xl p-4">
                        <Text className="text-gray-400 text-sm mb-1">Total Hires</Text>
                        <Text className="text-white text-2xl font-bold">{hires.length}</Text>
                    </Animated.View>
                    <Animated.View entering={FadeIn.delay(100)} className="flex-1 bg-[#141A2A] rounded-2xl p-4">
                        <Text className="text-gray-400 text-sm mb-1">Departments</Text>
                        <Text className="text-[#00D9FF] text-2xl font-bold">{departments.length}</Text>
                    </Animated.View>
                    <Animated.View entering={FadeIn.delay(200)} className="flex-1 bg-[#141A2A] rounded-2xl p-4">
                        <Text className="text-gray-400 text-sm mb-1">This Month</Text>
                        <Text className="text-[#00FFA3] text-2xl font-bold">4</Text>
                    </Animated.View>
                </View>

                {/* Recent Hires */}
                <Animated.View entering={FadeIn.delay(300)} className="mb-4">
                    <Text className="text-white font-bold text-lg mb-3">Recent Hires</Text>
                    <View className="space-y-3">
                        {hires.map((hire, index) => (
                            <Animated.View key={hire.id} entering={FadeIn.delay(350 + index * 50)} className="bg-[#141A2A] rounded-2xl p-4">
                                <View className="flex-row items-start justify-between mb-3">
                                    <View className="flex-1">
                                        <Text className="text-white font-semibold text-base mb-1">{hire.name}</Text>
                                        <Text className="text-gray-400 text-sm mb-2">{hire.position}</Text>
                                        <View className="flex-row items-center gap-2">
                                            <View className="bg-[#007BFF]/10 px-2 py-1 rounded-md">
                                                <Text className="text-[#007BFF] text-xs font-semibold">{hire.department}</Text>
                                            </View>
                                            <View className="bg-[#00FFA3]/10 px-2 py-1 rounded-md">
                                                <Text className="text-[#00FFA3] text-xs font-semibold">{hire.status}</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View className="items-end">
                                        <Text className="text-[#00D9FF] font-bold text-base">{hire.salary}</Text>
                                        <Text className="text-gray-400 text-xs">Salary</Text>
                                    </View>
                                </View>
                                <TouchableOpacity
                                    onPress={() => handleViewDetails(hire)}
                                    className="bg-[#007BFF]/10 py-2 rounded-lg items-center mt-2"
                                >
                                    <Text className="text-[#007BFF] text-sm font-semibold">View Details</Text>
                                </TouchableOpacity>
                            </Animated.View>
                        ))}
                    </View>
                </Animated.View>

                {/* Department Breakdown */}
                <Animated.View entering={FadeIn.delay(400)} className="mb-4">
                    <Text className="text-white font-bold text-lg mb-3">By Department</Text>
                    <View className="space-y-2">
                        {departments.map((dept, index) => {
                            const deptCount = hires.filter(h => h.department === dept).length;
                            return (
                                <Animated.View key={dept} entering={FadeIn.delay(450 + index * 50)} className="bg-[#141A2A] rounded-xl p-4 flex-row items-center justify-between">
                                    <View className="flex-row items-center gap-3">
                                        <View className="w-10 h-10 rounded-xl bg-[#007BFF]/10 items-center justify-center">
                                            <Ionicons name="people" size={20} color="#007BFF" />
                                        </View>
                                        <Text className="text-white font-semibold">{dept}</Text>
                                    </View>
                                    <View className="bg-[#007BFF]/10 px-3 py-1.5 rounded-lg">
                                        <Text className="text-[#007BFF] font-bold">{deptCount} {deptCount === 1 ? 'hire' : 'hires'}</Text>
                                    </View>
                                </Animated.View>
                            );
                        })}
                    </View>
                </Animated.View>
            </ScrollView>
        </View>
    );
}
