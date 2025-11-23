import React from 'react';
import { View, Text, TouchableOpacity, FlatList, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn } from 'react-native-reanimated';

interface BookingsScreenProps {
    onBack: () => void;
}

const bookings = [
    {
        id: '1',
        service: 'Plumbing',
        provider: 'Quick Fix Plumbing',
        date: 'Tomorrow',
        time: '10:00 AM',
        status: 'Upcoming',
        address: '123, Main Street, Mumbai',
    },
    {
        id: '2',
        service: 'Electrician',
        provider: 'Power Works',
        date: 'Today',
        time: '02:00 PM',
        status: 'In Progress',
        address: '123, Main Street, Mumbai',
    },
];

export default function BookingsScreen({ onBack }: BookingsScreenProps) {
    const renderBookingItem = ({ item, index }: { item: typeof bookings[0]; index: number }) => (
        <Animated.View entering={FadeIn.delay(index * 100)}>
            <View className="w-full bg-[#141A2A] rounded-2xl p-4 mb-3">
                <View className="flex-row items-start justify-between mb-2">
                    <View className="flex-1">
                        <Text className="text-white mb-1 font-semibold text-lg">{item.service}</Text>
                        <Text className="text-gray-400 text-sm">{item.provider}</Text>
                    </View>
                    <View className={`px-3 py-1 rounded-full ${item.status === 'Upcoming' ? 'bg-blue-500/10' : 'bg-yellow-500/10'
                        }`}>
                        <Text className={`text-sm ${item.status === 'Upcoming' ? 'text-blue-500' : 'text-yellow-500'
                            }`}>{item.status}</Text>
                    </View>
                </View>

                <View className="space-y-2">
                    <View className="flex-row items-center gap-2">
                        <Ionicons name="calendar" size={16} color="#6B7280" />
                        <Text className="text-gray-400 text-sm">{item.date} at {item.time}</Text>
                    </View>
                    <View className="flex-row items-center gap-2">
                        <Ionicons name="location" size={16} color="#6B7280" />
                        <Text className="text-gray-400 text-sm">{item.address}</Text>
                    </View>
                </View>

                <View className="flex-row gap-3 mt-4">
                    <TouchableOpacity
                        onPress={() => Alert.alert('Track Booking', `Tracking ${item.service} service\n\nProvider: ${item.provider}\nStatus: ${item.status}\nLocation: ${item.address}`)}
                        className="flex-1 bg-[#007BFF] py-2 rounded-xl items-center"
                    >
                        <Text className="text-white font-semibold">Track</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => Alert.alert(
                            'Cancel Booking',
                            `Are you sure you want to cancel ${item.service} service?`,
                            [
                                { text: 'No', style: 'cancel' },
                                { text: 'Yes, Cancel', style: 'destructive', onPress: () => Alert.alert('Cancelled', 'Booking cancelled successfully') }
                            ]
                        )}
                        className="flex-1 bg-[#141A2A] border border-gray-700 py-2 rounded-xl items-center"
                    >
                        <Text className="text-white font-semibold">Cancel</Text>
                    </TouchableOpacity>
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
                    <Text className="text-white text-xl font-semibold">Bookings</Text>
                </View>

                <FlatList
                    data={bookings}
                    renderItem={renderBookingItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ padding: 16 }}
                    ListEmptyComponent={
                        <View className="flex-1 items-center justify-center py-20">
                            <Text className="text-gray-400">No bookings found.</Text>
                        </View>
                    }
                />
            </SafeAreaView>
        </View>
    );
}
