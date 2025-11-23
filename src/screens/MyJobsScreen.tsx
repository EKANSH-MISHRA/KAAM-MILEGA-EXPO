import React from 'react';
import { View, Text, TouchableOpacity, FlatList, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { mockJobs, Job } from '../data/mockData';
import Animated, { FadeIn } from 'react-native-reanimated';

interface MyJobsScreenProps {
    onBack: () => void;
    onNavigate: (screen: string) => void;
}

export default function MyJobsScreen({ onBack, onNavigate }: MyJobsScreenProps) {
    const { user } = useAuth();
    const appliedJobIds = user?.appliedJobs || [];
    const appliedJobs = mockJobs.filter((job) => appliedJobIds.includes(job.id));

    const renderJobItem = ({ item, index }: { item: Job; index: number }) => (
        <Animated.View entering={FadeIn.delay(index * 100)}>
            <View className="w-full bg-[#141A2A] rounded-2xl p-4 mb-3">
                <View className="flex-row items-start justify-between mb-2">
                    <View className="flex-1">
                        <Text className="text-white mb-1 font-semibold text-lg">{item.title}</Text>
                        <Text className="text-gray-400 text-sm">{item.company}</Text>
                    </View>
                    <View className="bg-green-500/10 px-3 py-1 rounded-full">
                        <Text className="text-green-500 text-sm">Applied</Text>
                    </View>
                </View>
                <View className="flex-row items-center gap-4 mb-2">
                    <View className="flex-row items-center gap-1">
                        <Ionicons name="location" size={16} color="#6B7280" />
                        <Text className="text-gray-400 text-sm">{item.location}</Text>
                    </View>
                    <Text className="text-[#007BFF] text-sm">{item.salary}</Text>
                </View>
                <Text className="text-xs text-gray-500">Posted {item.postedDate}</Text>
            </View>
        </Animated.View>
    );

    return (
        <View className="flex-1 bg-[#0A0F1C]">
            <SafeAreaView edges={['top']} className="flex-1">
                <View className="px-4 py-4 flex-row items-center gap-3 border-b border-gray-800">
                    <TouchableOpacity
                        onPress={onBack}
                        className="w-10 h-10 rounded-full bg-[#141A2A] items-center justify-center"
                    >
                        <Ionicons name="arrow-back" size={24} color="white" />
                    </TouchableOpacity>
                    <Text className="text-white text-xl font-semibold">My Jobs</Text>
                </View>

                <FlatList
                    data={appliedJobs}
                    renderItem={renderJobItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ padding: 16 }}
                    ListEmptyComponent={
                        <View className="flex-1 items-center justify-center py-20">
                            <View className="w-20 h-20 rounded-full bg-[#141A2A] items-center justify-center mb-4">
                                <Ionicons name="briefcase-outline" size={40} color="#6B7280" />
                            </View>
                            <Text className="text-white text-lg font-semibold mb-2">No Applied Jobs</Text>
                            <Text className="text-gray-400 text-center px-10">
                                You haven't applied to any jobs yet. Browse jobs and apply to see them here.
                            </Text>
                            <TouchableOpacity
                                onPress={onBack}
                                className="mt-6 bg-[#007BFF] px-6 py-3 rounded-xl"
                            >
                                <Text className="text-white font-semibold">Browse Jobs</Text>
                            </TouchableOpacity>
                        </View>
                    }
                />
            </SafeAreaView>
        </View>
    );
}
