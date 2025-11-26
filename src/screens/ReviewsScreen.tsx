import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, Modal, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn } from 'react-native-reanimated';
import { supabase } from '../utils/supabase';
import { useAuth } from '../context/AuthContext';

interface ReviewsScreenProps {
    onBack: () => void;
    targetId?: string; // ID of the provider or service being reviewed
    targetType?: 'provider' | 'service';
}

export default function ReviewsScreen({ onBack, targetId, targetType = 'provider' }: ReviewsScreenProps) {
    const { user } = useAuth();
    const [reviews, setReviews] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [modalVisible, setModalVisible] = useState(false);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');

    useEffect(() => {
        if (targetId) {
            fetchReviews();
        }
    }, [targetId]);

    const fetchReviews = async () => {
        try {
            let query = supabase
                .from('reviews')
                .select(`
                    *,
                    reviewer:profiles!reviewer_id(name, avatar_url)
                `)
                .order('created_at', { ascending: false });

            if (targetType === 'provider') {
                query = query.eq('reviewee_id', targetId);
            } else {
                query = query.eq('service_id', targetId);
            }

            const { data, error } = await query;

            if (error) throw error;

            setReviews(data || []);
        } catch (error) {
            console.error('Error fetching reviews:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmitReview = async () => {
        if (!user) {
            Alert.alert('Error', 'You must be logged in to review.');
            return;
        }
        if (rating === 0) {
            Alert.alert('Error', 'Please select a rating.');
            return;
        }

        try {
            const reviewData: any = {
                reviewer_id: user.id,
                rating,
                comment,
            };

            if (targetType === 'provider') {
                reviewData.reviewee_id = targetId;
            } else {
                reviewData.service_id = targetId;
            }

            const { error } = await supabase
                .from('reviews')
                .insert(reviewData);

            if (error) throw error;

            Alert.alert('Success', 'Review submitted successfully!');
            setModalVisible(false);
            setRating(0);
            setComment('');
            fetchReviews(); // Refresh list
        } catch (error) {
            console.error('Error submitting review:', error);
            Alert.alert('Error', 'Failed to submit review.');
        }
    };

    const renderReviewItem = ({ item, index }: { item: any; index: number }) => (
        <Animated.View entering={FadeIn.delay(index * 100)}>
            <View className="w-full bg-[#141A2A] rounded-2xl p-4 mb-3">
                <View className="flex-row items-start justify-between mb-2">
                    <View>
                        <Text className="text-white mb-1 font-semibold text-lg">{item.reviewer?.name || 'Anonymous'}</Text>
                        <Text className="text-gray-400 text-xs">{new Date(item.created_at).toLocaleDateString()}</Text>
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
                <View className="px-4 py-4 flex-row items-center justify-between border-b border-gray-800">
                    <View className="flex-row items-center gap-3">
                        <TouchableOpacity
                            onPress={onBack}
                            className="w-10 h-10 rounded-full bg-[#141A2A] items-center justify-center"
                        >
                            <Ionicons name="arrow-back" size={24} color="white" />
                        </TouchableOpacity>
                        <Text className="text-white text-xl font-semibold">Reviews</Text>
                    </View>
                    <TouchableOpacity
                        onPress={() => setModalVisible(true)}
                        className="bg-[#007BFF] px-4 py-2 rounded-lg"
                    >
                        <Text className="text-white font-semibold">Write Review</Text>
                    </TouchableOpacity>
                </View>

                <FlatList
                    data={reviews}
                    renderItem={renderReviewItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ padding: 16 }}
                    ListEmptyComponent={
                        <View className="flex-1 items-center justify-center py-20">
                            <Text className="text-gray-400">No reviews yet. Be the first!</Text>
                        </View>
                    }
                />

                {/* Write Review Modal */}
                <Modal
                    animationType="slide"
                    transparent={true}
                    visible={modalVisible}
                    onRequestClose={() => setModalVisible(false)}
                >
                    <View className="flex-1 justify-end bg-black/50">
                        <View className="bg-[#141A2A] rounded-t-3xl p-6">
                            <Text className="text-white text-xl font-bold mb-4">Write a Review</Text>

                            <View className="flex-row justify-center gap-2 mb-6">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <TouchableOpacity key={star} onPress={() => setRating(star)}>
                                        <Ionicons
                                            name={star <= rating ? "star" : "star-outline"}
                                            size={32}
                                            color="#FFD700"
                                        />
                                    </TouchableOpacity>
                                ))}
                            </View>

                            <TextInput
                                className="bg-[#0A0F1C] text-white p-4 rounded-xl mb-4 h-32"
                                placeholder="Share your experience..."
                                placeholderTextColor="#6B7280"
                                multiline
                                textAlignVertical="top"
                                value={comment}
                                onChangeText={setComment}
                            />

                            <View className="flex-row gap-3">
                                <TouchableOpacity
                                    onPress={() => setModalVisible(false)}
                                    className="flex-1 bg-gray-700 py-3 rounded-xl items-center"
                                >
                                    <Text className="text-white font-semibold">Cancel</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={handleSubmitReview}
                                    className="flex-1 bg-[#007BFF] py-3 rounded-xl items-center"
                                >
                                    <Text className="text-white font-semibold">Submit</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Modal>
            </SafeAreaView>
        </View>
    );
}
