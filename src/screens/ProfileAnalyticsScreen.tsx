import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

interface ProfileAnalyticsScreenProps {
    onBack: () => void;
}

export default function ProfileAnalyticsScreen({ onBack }: ProfileAnalyticsScreenProps) {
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
                    <Text className="text-white text-xl font-semibold">Profile Analytics</Text>
                </View>

                <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
                    <View className="flex-row gap-4 mb-6">
                        <LinearGradient
                            colors={['#FF6B00', '#FF8800']}
                            className="flex-1 rounded-2xl p-4"
                        >
                            <View className="w-10 h-10 rounded-full bg-white/20 items-center justify-center mb-3">
                                <Ionicons name="eye" size={24} color="white" />
                            </View>
                            <Text className="text-white/80 text-sm">Total Views</Text>
                            <Text className="text-white text-3xl font-bold">156</Text>
                            <Text className="text-white/60 text-xs mt-1">+12% this week</Text>
                        </LinearGradient>

                        <LinearGradient
                            colors={['#007BFF', '#00D9FF']}
                            className="flex-1 rounded-2xl p-4"
                        >
                            <View className="w-10 h-10 rounded-full bg-white/20 items-center justify-center mb-3">
                                <Ionicons name="person-add" size={24} color="white" />
                            </View>
                            <Text className="text-white/80 text-sm">Profile Clicks</Text>
                            <Text className="text-white text-3xl font-bold">48</Text>
                            <Text className="text-white/60 text-xs mt-1">+5% this week</Text>
                        </LinearGradient>
                    </View>

                    <View className="bg-[#141A2A] rounded-2xl p-6 mb-4">
                        <Text className="text-white text-lg font-bold mb-4">Weekly Performance</Text>
                        <View className="flex-row justify-between items-end h-40">
                            {[40, 65, 30, 85, 50, 90, 60].map((h, i) => (
                                <View key={i} className="items-center gap-2">
                                    <View
                                        style={{ height: `${h}%` }}
                                        className={`w-8 rounded-t-lg ${i === 5 ? 'bg-[#FF6B00]' : 'bg-[#2A3245]'}`}
                                    />
                                    <Text className="text-gray-500 text-xs">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</Text>
                                </View>
                            ))}
                        </View>
                    </View>

                    <View className="bg-[#141A2A] rounded-2xl p-4">
                        <Text className="text-white text-lg font-bold mb-4">Top Search Terms</Text>
                        {[
                            { term: 'Plumber near me', count: 45 },
                            { term: 'Emergency repair', count: 32 },
                            { term: 'Pipe fitting', count: 28 },
                            { term: 'Bathroom leak', count: 15 },
                        ].map((item, index) => (
                            <View key={index} className="flex-row justify-between items-center py-3 border-b border-gray-800 last:border-0">
                                <Text className="text-gray-300">{item.term}</Text>
                                <Text className="text-[#FF6B00] font-bold">{item.count}</Text>
                            </View>
                        ))}
                    </View>
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}
