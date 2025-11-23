import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, Linking, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import Toast from 'react-native-toast-message';
import { JobSeeker } from '../data/mockData';

interface JobSeekerDetailsScreenProps {
    jobSeeker: JobSeeker;
    onBack: () => void;
}

export default function JobSeekerDetailsScreen({ jobSeeker, onBack }: JobSeekerDetailsScreenProps) {
    const [isSaved, setIsSaved] = useState(false);

    const getAvailabilityColor = (availability: string) => {
        switch (availability) {
            case 'Available': return '#00FFA3';
            case 'Busy': return '#FFB800';
            case 'Not Available': return '#FF6B6B';
            default: return '#6B7280';
        }
    };

    const handleContact = () => {
        if (jobSeeker.phone) {
            Linking.openURL(`tel:${jobSeeker.phone}`);
        }
    };

    const handleEmail = () => {
        if (jobSeeker.email) {
            Linking.openURL(`mailto:${jobSeeker.email}`);
        }
    };

    const handleScheduleInterview = () => {
        Alert.alert(
            'Schedule Interview',
            `Would you like to schedule an interview with ${jobSeeker.name}?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Confirm',
                    onPress: () => {
                        Toast.show({
                            type: 'success',
                            text1: 'Interview Scheduled!',
                            text2: `Interview with ${jobSeeker.name} has been scheduled.`,
                        });
                    },
                },
            ]
        );
    };

    const handleSaveProfile = () => {
        setIsSaved(!isSaved);
        Toast.show({
            type: 'success',
            text1: isSaved ? 'Profile Unsaved' : 'Profile Saved!',
            text2: isSaved ? `${jobSeeker.name}'s profile removed from saved.` : `${jobSeeker.name}'s profile saved successfully.`,
        });
    };

    return (
        <View className="flex-1 bg-[#0A0F1C]">
            <View className="bg-[#141A2A] px-4 py-4 flex-row items-center justify-between">
                <TouchableOpacity onPress={onBack} className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center">
                    <Ionicons name="arrow-back" size={24} color="white" />
                </TouchableOpacity>
                <Text className="text-white text-lg font-semibold">Candidate Profile</Text>
                <View className="w-10" />
            </View>

            <ScrollView className="flex-1" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 32 }}>
                <Animated.View entering={FadeIn} className="px-4 py-6">
                    {/* Profile Header */}
                    <View className="bg-[#141A2A] rounded-2xl p-6 mb-4">
                        <View className="items-center mb-4">
                            <View className="w-24 h-24 rounded-full bg-[#0A0F1C] items-center justify-center overflow-hidden mb-3">
                                {jobSeeker.profileImage ? (
                                    <Image source={{ uri: jobSeeker.profileImage }} style={{ width: 96, height: 96 }} />
                                ) : (
                                    <Ionicons name="person" size={48} color="#6B7280" />
                                )}
                            </View>
                            <Text className="text-white text-2xl font-bold mb-1">{jobSeeker.name}</Text>
                            <Text className="text-gray-400 text-base mb-2">{jobSeeker.title}</Text>

                            <View className="flex-row items-center gap-1 mb-3">
                                <Ionicons name="star" size={18} color="#FFB800" />
                                <Text className="text-[#FFB800] text-lg font-semibold">{jobSeeker.rating}</Text>
                                <Text className="text-gray-400 text-sm ml-1">Rating</Text>
                            </View>

                            <View className="flex-row items-center gap-2">
                                <View
                                    className="w-3 h-3 rounded-full"
                                    style={{ backgroundColor: getAvailabilityColor(jobSeeker.availability) }}
                                />
                                <Text className="text-gray-300">{jobSeeker.availability}</Text>
                            </View>
                        </View>

                        <View className="flex-row gap-3">
                            <TouchableOpacity
                                onPress={handleContact}
                                className="flex-1 bg-[#007BFF] py-3 rounded-xl flex-row items-center justify-center gap-2"
                            >
                                <Ionicons name="call" size={18} color="white" />
                                <Text className="text-white font-semibold">Call</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={handleEmail}
                                className="flex-1 bg-[#007BFF]/10 border border-[#007BFF]/30 py-3 rounded-xl flex-row items-center justify-center gap-2"
                            >
                                <Ionicons name="mail" size={18} color="#007BFF" />
                                <Text className="text-[#007BFF] font-semibold">Email</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Quick Info - Improved Spacing */}
                    <View className="bg-[#141A2A] rounded-2xl p-6 mb-4">
                        <Text className="text-white font-bold text-xl mb-5">Quick Info</Text>

                        <View className="space-y-5">
                            <View className="flex-row items-center gap-4 pb-4 border-b border-gray-700">
                                <View className="w-12 h-12 rounded-xl bg-[#007BFF]/10 items-center justify-center">
                                    <Ionicons name="location" size={24} color="#007BFF" />
                                </View>
                                <View className="flex-1">
                                    <Text className="text-gray-400 text-sm mb-1.5">Location</Text>
                                    <Text className="text-white text-lg font-medium">{jobSeeker.location}</Text>
                                </View>
                            </View>

                            <View className="flex-row items-center gap-4 pb-4 border-b border-gray-700">
                                <View className="w-12 h-12 rounded-xl bg-[#00D9FF]/10 items-center justify-center">
                                    <Ionicons name="briefcase" size={24} color="#00D9FF" />
                                </View>
                                <View className="flex-1">
                                    <Text className="text-gray-400 text-sm mb-1.5">Experience</Text>
                                    <Text className="text-white text-lg font-medium">{jobSeeker.experience}</Text>
                                </View>
                            </View>

                            <View className="flex-row items-center gap-4 pb-4 border-b border-gray-700">
                                <View className="w-12 h-12 rounded-xl bg-[#00FFA3]/10 items-center justify-center">
                                    <Ionicons name="cash" size={24} color="#00FFA3" />
                                </View>
                                <View className="flex-1">
                                    <Text className="text-gray-400 text-sm mb-1.5">Expected Salary</Text>
                                    <Text className="text-white text-lg font-medium">{jobSeeker.expectedSalary}</Text>
                                </View>
                            </View>

                            {jobSeeker.education && (
                                <View className="flex-row items-center gap-4">
                                    <View className="w-12 h-12 rounded-xl bg-[#FFB800]/10 items-center justify-center">
                                        <Ionicons name="school" size={24} color="#FFB800" />
                                    </View>
                                    <View className="flex-1">
                                        <Text className="text-gray-400 text-sm mb-1.5">Education</Text>
                                        <Text className="text-white text-lg font-medium">{jobSeeker.education}</Text>
                                    </View>
                                </View>
                            )}
                        </View>
                    </View>

                    {/* About */}
                    <View className="bg-[#141A2A] rounded-2xl p-4 mb-4">
                        <Text className="text-white font-semibold text-lg mb-2">About</Text>
                        <Text className="text-gray-400 leading-6">{jobSeeker.bio}</Text>
                    </View>

                    {/* Skills */}
                    <View className="bg-[#141A2A] rounded-2xl p-4 mb-4">
                        <Text className="text-white font-semibold text-lg mb-3">Skills</Text>
                        <View className="flex-row flex-wrap gap-2">
                            {jobSeeker.skills.map((skill, index) => (
                                <View key={index} className="bg-[#007BFF]/10 px-3 py-2 rounded-lg">
                                    <Text className="text-[#007BFF]">{skill}</Text>
                                </View>
                            ))}
                        </View>
                    </View>

                    {/* Work Experience */}
                    {jobSeeker.workExperience && jobSeeker.workExperience.length > 0 && (
                        <View className="bg-[#141A2A] rounded-2xl p-4 mb-4">
                            <Text className="text-white font-semibold text-lg mb-3">Work Experience</Text>
                            <View className="space-y-4">
                                {jobSeeker.workExperience.map((exp, index) => (
                                    <View key={index} className="bg-[#0A0F1C] rounded-xl p-4">
                                        <Text className="text-white font-semibold mb-1">{exp.role}</Text>
                                        <Text className="text-gray-400 mb-1">{exp.company}</Text>
                                        <View className="flex-row items-center gap-1">
                                            <Ionicons name="calendar" size={14} color="#6B7280" />
                                            <Text className="text-gray-500 text-sm">{exp.duration}</Text>
                                        </View>
                                    </View>
                                ))}
                            </View>
                        </View>
                    )}

                    {/* Certifications */}
                    {jobSeeker.certifications && jobSeeker.certifications.length > 0 && (
                        <View className="bg-[#141A2A] rounded-2xl p-4 mb-4">
                            <Text className="text-white font-semibold text-lg mb-3">Certifications</Text>
                            <View className="space-y-2">
                                {jobSeeker.certifications.map((cert, index) => (
                                    <View key={index} className="flex-row items-center gap-2">
                                        <Ionicons name="ribbon" size={16} color="#00FFA3" />
                                        <Text className="text-gray-300">{cert}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>
                    )}

                    {/* Contact Information */}
                    <View className="bg-[#141A2A] rounded-2xl p-4 mb-4">
                        <Text className="text-white font-semibold text-lg mb-3">Contact Information</Text>
                        <View className="space-y-3">
                            {jobSeeker.email && (
                                <View className="flex-row items-center gap-3">
                                    <Ionicons name="mail" size={20} color="#007BFF" />
                                    <Text className="text-gray-300">{jobSeeker.email}</Text>
                                </View>
                            )}
                            {jobSeeker.phone && (
                                <View className="flex-row items-center gap-3">
                                    <Ionicons name="call" size={20} color="#00D9FF" />
                                    <Text className="text-gray-300">{jobSeeker.phone}</Text>
                                </View>
                            )}
                        </View>
                    </View>

                    {/* Action Buttons */}
                    <View className="flex-row gap-3 mb-6">
                        <TouchableOpacity
                            onPress={handleScheduleInterview}
                            className="flex-1 bg-[#00FFA3] py-4 rounded-xl items-center"
                        >
                            <Text className="text-[#0A0F1C] font-bold text-base">Schedule Interview</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={handleSaveProfile}
                            className={`flex-1 ${isSaved ? 'bg-[#007BFF]' : 'bg-[#007BFF]/10'} border border-[#007BFF]/30 py-4 rounded-xl items-center flex-row justify-center gap-2`}
                        >
                            <Ionicons name={isSaved ? "bookmark" : "bookmark-outline"} size={18} color={isSaved ? "white" : "#007BFF"} />
                            <Text className={`${isSaved ? 'text-white' : 'text-[#007BFF]'} font-semibold text-base`}>
                                {isSaved ? 'Saved' : 'Save Profile'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </Animated.View>
            </ScrollView>
        </View>
    );
}
