import React from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn } from 'react-native-reanimated';

interface JobsHistoryScreenProps {
    onBack: () => void;
}

const jobs = [
    { id: '1', customer: 'Priya Singh', service: 'Pipe Fitting', date: 'Yesterday', amount: '₹800', status: 'Completed', rating: 5 },
    { id: '2', customer: 'Amit Shah', service: 'General Checkup', date: '20 Nov', amount: '₹500', status: 'Completed', rating: 4 },
    { id: '3', customer: 'Sneha Gupta', service: 'Cleaning', date: '18 Nov', amount: '₹1200', status: 'Completed', rating: 5 },
    { id: '4', customer: 'Vikram Malhotra', service: 'Wiring', date: '15 Nov', amount: '₹450', status: 'Completed', rating: 5 },
    { id: '5', customer: 'Anjali Mehta', service: 'Installation', date: '10 Nov', amount: '₹1500', status: 'Completed', rating: 4 },
];

export default function JobsHistoryScreen({ onBack }: JobsHistoryScreenProps) {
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
                    <Text className="text-white text-xl font-semibold">Jobs History</Text>
                </View>

                <FlatList
                    data={jobs}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ padding: 16 }}
                    renderItem={({ item, index }) => (
                        <Animated.View
                            entering={FadeIn.delay(index * 100)}
                            className="bg-[#141A2A] rounded-2xl p-4 mb-3"
                        >
                            <View className="flex-row justify-between items-start mb-2">
                                <View>
                                    <Text className="text-white font-semibold text-lg">{item.customer}</Text>
                                    <Text className="text-gray-400 text-sm">{item.service}</Text>
                                </View>
                                <View className="bg-[#007BFF]/20 px-3 py-1 rounded-full">
                                    <Text className="text-[#007BFF] text-xs font-bold">{item.status}</Text>
                                </View>
                            </View>

                            <View className="flex-row justify-between items-center mt-2 pt-2 border-t border-gray-800">
                                <Text className="text-gray-400 text-xs">{item.date}</Text>
                                <View className="flex-row items-center gap-3">
                                    <View className="flex-row items-center gap-1">
                                        <Ionicons name="star" size={14} color="#FFD700" />
                                        <Text className="text-white font-bold">{item.rating}</Text>
                                    </View>
                                    <Text className="text-[#00FFA3] font-bold">{item.amount}</Text>
                                </View>
                            </View>
                        </Animated.View>
                    )}
                />
            </SafeAreaView>
        </View>
    );
}
