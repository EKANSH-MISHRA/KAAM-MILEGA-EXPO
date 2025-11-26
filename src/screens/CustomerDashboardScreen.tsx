import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Dimensions, Alert, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '../utils/supabase';

interface CustomerDashboardScreenProps {
    userName: string;
    onNavigate: (screen: string, data?: any) => void;
}

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

const serviceCategories = [
    { id: '1', name: 'Plumbing', icon: 'water', color: '#3B82F6', gradient: ['#3B82F6', '#2563EB'] as const },
    { id: '2', name: 'Electrician', icon: 'flash', color: '#F59E0B', gradient: ['#F59E0B', '#D97706'] as const },
    { id: '3', name: 'Carpenter', icon: 'hammer', color: '#8B5CF6', gradient: ['#8B5CF6', '#7C3AED'] as const },
    { id: '4', name: 'Painter', icon: 'color-palette', color: '#EC4899', gradient: ['#EC4899', '#DB2777'] as const },
    { id: '5', name: 'Cleaning', icon: 'sparkles', color: '#10B981', gradient: ['#10B981', '#059669'] as const },
    { id: '6', name: 'AC Repair', icon: 'snow', color: '#06B6D4', gradient: ['#06B6D4', '#0891B2'] as const },
];

export default function CustomerDashboardScreen({ userName, onNavigate }: CustomerDashboardScreenProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [featuredServices, setFeaturedServices] = useState<any[]>([]);
    const [nearbyProviders, setNearbyProviders] = useState<any[]>([]);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            // Fetch Featured Services
            const { data: services, error: servicesError } = await supabase
                .from('services')
                .select(`
                    *,
                    provider:profiles(name, rating, avatar_url)
                `)
                .limit(5);

            if (servicesError) throw servicesError;

            const formattedServices = services?.map(service => ({
                id: service.id,
                title: service.title,
                provider: service.provider?.name || 'Unknown Provider',
                rating: service.provider?.rating || 0,
                price: `₹${service.price}`,
                image: '🔧', // Placeholder, ideally fetch from service images
                description: service.description
            })) || [];
            setFeaturedServices(formattedServices);

            // Fetch Nearby Providers (Online)
            const { data: providers, error: providersError } = await supabase
                .from('profiles')
                .select('*')
                .eq('role', 'service-provider')
                .eq('is_online', true)
                .limit(5);

            if (providersError) throw providersError;
            setNearbyProviders(providers || []);

        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        }
    };

    const handleBookService = async (service: any) => {
        Alert.alert(
            'Book Service',
            `Book ${service.title}?\n\nProvider: ${service.provider}\nPrice: ${service.price}\nRating: ${service.rating}⭐`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Confirm Booking',
                    onPress: async () => {
                        // Create booking in DB
                        // Note: This requires current user ID which we should get from AuthContext
                        // For now, just navigating to booking flow or showing success
                        onNavigate('booking-confirmation', { service });
                    }
                }
            ]
        );
    };

    return (
        <View className="flex-1 bg-[#0A0F1C]">
            <SafeAreaView edges={['top']} className="flex-1">
                {/* Premium Header */}
                <LinearGradient
                    colors={['#1E293B', '#0F172A']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    className="px-5 pb-6 pt-3"
                >
                    <View className="flex-row items-center justify-between mb-6">
                        <View className="flex-row items-center gap-3">
                            <TouchableOpacity
                                onPress={() => onNavigate('profile')}
                                className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-white/10"
                            >
                                <LinearGradient
                                    colors={['#3B82F6', '#2563EB']}
                                    className="w-full h-full items-center justify-center"
                                >
                                    <Ionicons name="person" size={24} color="white" />
                                </LinearGradient>
                            </TouchableOpacity>
                            <View>
                                <Text className="text-gray-400 text-xs uppercase tracking-wider">Welcome back</Text>
                                <Text className="text-white font-bold text-lg tracking-wide">{userName}</Text>
                            </View>
                        </View>
                        <View className="flex-row items-center gap-2">
                            <TouchableOpacity
                                onPress={() => onNavigate('wallet')}
                                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 items-center justify-center"
                            >
                                <Ionicons name="wallet-outline" size={22} color="#10B981" />
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => onNavigate('notifications')}
                                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 items-center justify-center relative"
                            >
                                <Ionicons name="notifications-outline" size={22} color="white" />
                                <View className="absolute top-2 right-2 w-2 h-2 bg-[#EF4444] rounded-full" />
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => onNavigate('sidebar')}
                                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 items-center justify-center"
                            >
                                <Ionicons name="menu" size={22} color="white" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Premium Search Bar */}
                    <View className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden">
                        <View className="flex-row items-center px-4 py-3">
                            <Ionicons name="search" size={22} color="#9CA3AF" />
                            <TextInput
                                placeholder="Search for services..."
                                placeholderTextColor="#6B7280"
                                value={searchQuery}
                                onChangeText={setSearchQuery}
                                className="flex-1 text-white ml-3 text-base"
                            />
                            <TouchableOpacity
                                onPress={() => onNavigate('map')}
                                className="ml-2"
                            >
                                <LinearGradient
                                    colors={['#3B82F6', '#2563EB']}
                                    className="px-4 py-2 rounded-xl"
                                >
                                    <Ionicons name="location" size={18} color="white" />
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                    </View>
                </LinearGradient>

                <ScrollView
                    className="flex-1"
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 20 }}
                >
                    {/* Quick Stats Card */}
                    <Animated.View entering={FadeInDown.delay(100)} className="px-5 mt-6">
                        <LinearGradient
                            colors={['#3B82F6', '#2563EB']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            className="rounded-3xl p-5 shadow-lg"
                        >
                            <View className="flex-row items-center justify-between">
                                <View className="flex-1">
                                    <Text className="text-white/80 text-sm mb-1">Your Bookings</Text>
                                    <Text className="text-white text-3xl font-bold mb-1">12</Text>
                                    <Text className="text-white/60 text-xs">3 Active • 9 Completed</Text>
                                </View>
                                <View className="w-16 h-16 rounded-2xl bg-white/20 items-center justify-center">
                                    <Ionicons name="calendar" size={32} color="white" />
                                </View>
                            </View>
                            <TouchableOpacity
                                onPress={() => onNavigate('bookings')}
                                className="mt-4 bg-white/20 rounded-xl py-3 items-center"
                            >
                                <Text className="text-white font-semibold">View All Bookings</Text>
                            </TouchableOpacity>
                        </LinearGradient>
                    </Animated.View>

                    {/* Service Categories */}
                    <View className="px-5 mt-8">
                        <View className="flex-row items-center justify-between mb-4">
                            <Text className="text-white text-xl font-bold tracking-wide">Popular Services</Text>
                            <TouchableOpacity onPress={() => onNavigate('services')}>
                                <Text className="text-[#3B82F6] font-semibold">See All</Text>
                            </TouchableOpacity>
                        </View>

                        <View className="flex-row flex-wrap gap-3">
                            {serviceCategories.map((category, index) => (
                                <Animated.View
                                    key={category.id}
                                    entering={FadeIn.delay(index * 100)}
                                    style={{ width: CARD_WIDTH }}
                                >
                                    <TouchableOpacity
                                        onPress={() => onNavigate('services', { category: category.name })}
                                        className="bg-[#141A2A] rounded-2xl p-4 border border-white/5"
                                    >
                                        <LinearGradient
                                            colors={category.gradient}
                                            className="w-14 h-14 rounded-2xl items-center justify-center mb-3"
                                        >
                                            <Ionicons name={category.icon as any} size={28} color="white" />
                                        </LinearGradient>
                                        <Text className="text-white font-semibold text-base mb-1">{category.name}</Text>
                                        <Text className="text-gray-400 text-xs">50+ Providers</Text>
                                    </TouchableOpacity>
                                </Animated.View>
                            ))}
                        </View>
                    </View>

                    {/* Featured Services */}
                    <View className="px-5 mt-8">
                        <View className="flex-row items-center justify-between mb-4">
                            <Text className="text-white text-xl font-bold tracking-wide">Featured Services</Text>
                            <TouchableOpacity>
                                <Text className="text-[#3B82F6] font-semibold">View All</Text>
                            </TouchableOpacity>
                        </View>

                        {featuredServices.length === 0 ? (
                            <Text className="text-gray-500 text-center py-4">No services available yet.</Text>
                        ) : (
                            featuredServices.map((service, index) => (
                                <Animated.View
                                    key={service.id}
                                    entering={FadeInDown.delay(index * 100)}
                                    className="mb-4"
                                >
                                    <TouchableOpacity
                                        onPress={() => onNavigate('service-details', { service })}
                                        className="bg-[#141A2A] rounded-3xl overflow-hidden border border-white/5"
                                    >
                                        <View className="flex-row p-4">
                                            <LinearGradient
                                                colors={['#3B82F6', '#8B5CF6']}
                                                start={{ x: 0, y: 0 }}
                                                end={{ x: 1, y: 1 }}
                                                className="w-20 h-20 rounded-2xl items-center justify-center mr-4"
                                            >
                                                <Text className="text-5xl">{service.image}</Text>
                                            </LinearGradient>
                                            <View className="flex-1">
                                                <Text className="text-white font-bold text-lg mb-1">{service.title}</Text>
                                                <Text className="text-gray-400 text-sm mb-2">{service.provider}</Text>
                                                <View className="flex-row items-center justify-between">
                                                    <View className="flex-row items-center gap-1">
                                                        <Ionicons name="star" size={16} color="#F59E0B" />
                                                        <Text className="text-white font-semibold">{service.rating}</Text>
                                                        <Text className="text-gray-400 text-xs ml-1">(120 reviews)</Text>
                                                    </View>
                                                    <View className="bg-[#10B981]/10 px-3 py-1 rounded-full">
                                                        <Text className="text-[#10B981] font-bold">{service.price}</Text>
                                                    </View>
                                                </View>
                                            </View>
                                        </View>
                                        <TouchableOpacity
                                            onPress={() => handleBookService(service)}
                                        >
                                            <LinearGradient
                                                colors={['#3B82F6', '#2563EB']}
                                                start={{ x: 0, y: 0 }}
                                                end={{ x: 1, y: 0 }}
                                                className="py-3 items-center"
                                            >
                                                <Text className="text-white font-bold uppercase tracking-wide">Book Now</Text>
                                            </LinearGradient>
                                        </TouchableOpacity>
                                    </TouchableOpacity>
                                </Animated.View>
                            ))
                        )}
                    </View>

                    {/* Nearby Providers */}
                    <View className="px-5 mt-8">
                        <View className="flex-row items-center justify-between mb-4">
                            <Text className="text-white text-xl font-bold tracking-wide">Nearby Providers</Text>
                            <TouchableOpacity onPress={() => onNavigate('map')}>
                                <Text className="text-[#3B82F6] font-semibold">View Map</Text>
                            </TouchableOpacity>
                        </View>

                        {nearbyProviders.length > 0 ? (
                            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="gap-4">
                                {nearbyProviders.map((provider, index) => (
                                    <TouchableOpacity
                                        key={provider.id}
                                        onPress={() => onNavigate('provider-details', { provider })}
                                        className="bg-[#141A2A] rounded-2xl p-4 border border-white/5 w-40 items-center"
                                    >
                                        <View className="w-16 h-16 rounded-full bg-gray-700 mb-3 overflow-hidden">
                                            {provider.avatar_url ? (
                                                <Image source={{ uri: provider.avatar_url }} className="w-full h-full" />
                                            ) : (
                                                <View className="w-full h-full items-center justify-center bg-gray-600">
                                                    <Ionicons name="person" size={32} color="white" />
                                                </View>
                                            )}
                                        </View>
                                        <Text className="text-white font-semibold text-center mb-1" numberOfLines={1}>{provider.name}</Text>
                                        <Text className="text-gray-400 text-xs text-center mb-2" numberOfLines={1}>{provider.serviceCategory || 'Provider'}</Text>
                                        <View className="flex-row items-center gap-1">
                                            <Ionicons name="star" size={12} color="#F59E0B" />
                                            <Text className="text-white text-xs">{provider.rating || 0}</Text>
                                        </View>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        ) : (
                            <View className="bg-[#141A2A] rounded-3xl p-6 border border-white/5 items-center">
                                <View className="w-20 h-20 rounded-full bg-[#3B82F6]/10 items-center justify-center mb-4">
                                    <Ionicons name="location" size={40} color="#3B82F6" />
                                </View>
                                <Text className="text-white font-bold text-lg mb-1">No Providers Nearby</Text>
                                <Text className="text-gray-400 text-center text-sm mb-4">
                                    We couldn't find any active providers in your area right now.
                                </Text>
                            </View>
                        )}
                    </View>
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}
