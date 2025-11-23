import React from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn } from 'react-native-reanimated';

interface ReviewsScreenProps {
    onBack: () => void;
}

const reviews = [
    {
        id: '1',
        company: 'Tech Solutions Inc',
        rating: 5,
        comment: 'Great candidate! Very knowledgeable in React Native.',
        date: '2 days ago',
    },
    {
        id: '2',
        company: 'Creative Studio',
        rating: 4,
        comment: 'Good design skills, but needs to improve communication.',
        date: '1 week ago',
    },
];

export default function ReviewsScreen({ onBack }: ReviewsScreenProps) {
    const renderReviewItem = ({ item, index }: { item: typeof reviews[0]; index: number }) => (
        <Animated.View entering={FadeIn.delay(index * 100)}>
            <View className="w-full bg-[#141A2A] rounded-2xl p-4 mb-3">
                <View className="flex-row items-start justify-between mb-2">
                    <View>
                        <Text className="text-white mb-1 font-semibold text-lg">{item.company}</Text>
                        <Text className="text-gray-400 text-xs">{item.date}</Text>
                    </View>
                    <View className="flex-row items-center gap-1 bg-yellow-500/10 px-2 py-1 rounded-lg">
                        <Text className="text-yellow-500 font-bold">{item.rating}</Text>
                        <Ionicons name="star" size={14} color="#FFD700" />
                    </View>
                </View>
                <Text className="text-gray-300">{item.comment}</Text>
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
                    <Text className="text-white text-xl font-semibold">Reviews</Text>
                </View>

                <FlatList
                    data={reviews}
                    renderItem={renderReviewItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ padding: 16 }}
                    ListEmptyComponent={
                        <View className="flex-1 items-center justify-center py-20">
                            <Text className="text-gray-400">No reviews yet.</Text>
                        </View>
                    }
                />
            </SafeAreaView>
        </View>
    );
}
