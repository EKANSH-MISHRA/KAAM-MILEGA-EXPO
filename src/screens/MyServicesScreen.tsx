import React from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn } from 'react-native-reanimated';

interface MyServicesScreenProps {
    onBack: () => void;
}

const completedServices = [
    {
        id: '1',
        service: 'Home Cleaning',
        provider: 'CleanPro Services',
        date: '15 Nov 2023',
        amount: '₹499',
        status: 'Completed',
        rating: 5,
    },
    {
        id: '2',
        service: 'AC Repair',
        provider: 'Cool Air Tech',
        date: '10 Oct 2023',
        amount: '₹1200',
        status: 'Completed',
        rating: 4,
    },
];

export default function MyServicesScreen({ onBack }: MyServicesScreenProps) {
    const renderServiceItem = ({ item, index }: { item: typeof completedServices[0]; index: number }) => (
        <Animated.View entering={FadeIn.delay(index * 100)}>
            <View className="w-full bg-[#141A2A] rounded-2xl p-4 mb-3">
                <View className="flex-row items-start justify-between mb-2">
                    <View className="flex-1">
                        <Text className="text-white mb-1 font-semibold text-lg">{item.service}</Text>
                        <Text className="text-gray-400 text-sm">{item.provider}</Text>
                    </View>
                    <View className="bg-green-500/10 px-3 py-1 rounded-full">
                        <Text className="text-green-500 text-sm">{item.status}</Text>
                    </View>
                </View>
                <View className="flex-row items-center justify-between mb-2">
                    <Text className="text-gray-400 text-sm">{item.date}</Text>
                    <Text className="text-white font-semibold">{item.amount}</Text>
                </View>
                <View className="flex-row items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                        <Ionicons
                            key={i}
                            name={i < item.rating ? 'star' : 'star-outline'}
                            size={16}
                            color="#FFD700"
                        />
                    ))}
                </View>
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
                    <Text className="text-white text-xl font-semibold">My Services</Text>
                </View>

                <FlatList
                    data={completedServices}
                    renderItem={renderServiceItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ padding: 16 }}
                    ListEmptyComponent={
                        <View className="flex-1 items-center justify-center py-20">
                            <Text className="text-gray-400">No completed services yet.</Text>
                        </View>
                    }
                />
            </SafeAreaView>
        </View>
    );
}
