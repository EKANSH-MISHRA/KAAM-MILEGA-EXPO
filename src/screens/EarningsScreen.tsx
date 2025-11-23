import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

interface EarningsScreenProps {
    onBack: () => void;
}

const transactions = [
    { id: '1', customer: 'Rahul Kumar', service: 'Tap Repair', date: 'Today, 2:00 PM', amount: '₹350', status: 'Received' },
    { id: '2', customer: 'Priya Singh', service: 'Pipe Fitting', date: 'Yesterday', amount: '₹800', status: 'Received' },
    { id: '3', customer: 'Amit Shah', service: 'General Checkup', date: '20 Nov', amount: '₹500', status: 'Received' },
    { id: '4', customer: 'Sneha Gupta', service: 'Cleaning', date: '18 Nov', amount: '₹1200', status: 'Received' },
    { id: '5', customer: 'Vikram Malhotra', service: 'Wiring', date: '15 Nov', amount: '₹450', status: 'Received' },
];

export default function EarningsScreen({ onBack }: EarningsScreenProps) {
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
                    <Text className="text-white text-xl font-semibold">Total Earnings</Text>
                </View>

                <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                    <View className="p-4">
                        <LinearGradient
                            colors={['#00FFA3', '#007BFF']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            className="rounded-3xl p-6 mb-6"
                        >
                            <Text className="text-black/60 font-semibold mb-1">Total Balance</Text>
                            <Text className="text-black text-4xl font-bold mb-4">₹12,450</Text>
                            <View className="flex-row gap-4">
                                <View className="bg-black/10 px-4 py-2 rounded-xl">
                                    <Text className="text-black/60 text-xs">This Week</Text>
                                    <Text className="text-black font-bold">₹2,450</Text>
                                </View>
                                <View className="bg-black/10 px-4 py-2 rounded-xl">
                                    <Text className="text-black/60 text-xs">Last Month</Text>
                                    <Text className="text-black font-bold">₹8,500</Text>
                                </View>
                            </View>
                        </LinearGradient>

                        <Text className="text-white text-lg font-bold mb-4">Recent Transactions</Text>

                        {transactions.map((item, index) => (
                            <Animated.View
                                key={item.id}
                                entering={FadeIn.delay(index * 100)}
                                className="bg-[#141A2A] rounded-2xl p-4 mb-3 flex-row items-center justify-between"
                            >
                                <View className="flex-row items-center gap-3">
                                    <View className="w-10 h-10 rounded-full bg-[#00FFA3]/20 items-center justify-center">
                                        <Ionicons name="arrow-down" size={20} color="#00FFA3" />
                                    </View>
                                    <View>
                                        <Text className="text-white font-semibold">{item.customer}</Text>
                                        <Text className="text-gray-400 text-xs">{item.service} • {item.date}</Text>
                                    </View>
                                </View>
                                <View className="items-end">
                                    <Text className="text-[#00FFA3] font-bold text-lg">+{item.amount}</Text>
                                    <Text className="text-gray-500 text-xs">{item.status}</Text>
                                </View>
                            </Animated.View>
                        ))}
                    </View>
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}
