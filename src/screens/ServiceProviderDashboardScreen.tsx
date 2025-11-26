import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    Image,
    Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { supabase } from '../utils/supabase';
import { useAuth } from '../context/AuthContext';

interface ServiceProviderDashboardScreenProps {
    userName: string;
    profileImage?: string;
    serviceCategory?: string;
    rating?: number;
    onNavigate?: (screen: string, data?: any) => void;
    onLogout?: () => void;
}

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function ServiceProviderDashboardScreen({
    userName,
    profileImage,
    serviceCategory,
    rating = 0,
    onNavigate,
    onLogout,
}: ServiceProviderDashboardScreenProps) {
    const { user, updateProfile } = useAuth();
    const [isAvailable, setIsAvailable] = useState(user?.is_online || false);
    const [selectedBooking, setSelectedBooking] = useState<any>(null);

    // Sync local state with user profile
    React.useEffect(() => {
        if (user) {
            setIsAvailable(user.is_online || false);
        }
    }, [user]);

    // Poll for new bookings
    React.useEffect(() => {
        if (!isAvailable || !user) return;

        const fetchPendingBookings = async () => {
            const { data, error } = await supabase
                .from('bookings')
                .select(`
                    *,
                    customer:profiles!customer_id(name),
                    service:services(title, price)
                `)
                .eq('provider_id', user.id)
                .eq('status', 'pending')
                .order('created_at', { ascending: false })
                .limit(1)
                .single();

            if (data) {
                setSelectedBooking({
                    id: data.id,
                    customer: data.customer?.name || 'Unknown Customer',
                    service: data.service?.title || 'Service',
                    time: 'Now', // You might want to format created_at
                    status: data.status,
                    amount: `₹${data.service?.price || 0}`,
                    lat: 0, // Need to add location to booking or customer profile
                    lng: 0,
                    address: data.address || 'No address provided',
                    distance: '2.5 km', // Mock distance for now
                });
            }
        };

        const interval = setInterval(fetchPendingBookings, 5000); // Poll every 5s
        return () => clearInterval(interval);
    }, [isAvailable, user]);

    const handleToggleAvailability = async () => {
        const newState = !isAvailable;
        setIsAvailable(newState); // Optimistic update
        const { error } = await updateProfile({ is_online: newState });
        if (error) {
            setIsAvailable(!newState); // Revert on error
            console.error('Failed to update availability:', error);
        }
    };

    const handleConfirmBooking = async (booking: any) => {
        try {
            const { error } = await supabase
                .from('bookings')
                .update({ status: 'confirmed' })
                .eq('id', booking.id);

            if (error) throw error;

            onNavigate?.('provider-navigation', { customer: booking });
            setSelectedBooking(null);
        } catch (error) {
            console.error('Error confirming booking:', error);
        }
    };

    const handleIgnoreBooking = async () => {
        if (!selectedBooking) return;
        try {
            const { error } = await supabase
                .from('bookings')
                .update({ status: 'rejected' })
                .eq('id', selectedBooking.id);

            if (error) throw error;
            setSelectedBooking(null);
        } catch (error) {
            console.error('Error rejecting booking:', error);
        }
    };

    // Simplified Metrics - Focus on Money and Jobs
    const metrics = [
        {
            id: 'earnings',
            label: "Today's Earnings",
            value: '₹1,250',
            icon: 'cash',
            color: '#00FFA3',
            route: 'earnings',
        },
        {
            id: 'jobs',
            label: 'Jobs Completed',
            value: '4',
            icon: 'checkmark-circle',
            color: '#007BFF',
            route: 'jobs-history',
        },
    ];

    return (
        <View className="flex-1 bg-[#0A0F1C]">
            {/* Header Section with Gradient */}
            <LinearGradient
                colors={['#1A2138', '#0A0F1C']}
                className="pt-12 pb-6 px-6 rounded-b-[32px] shadow-2xl border-b border-white/5"
            >
                <View className="flex-row items-center justify-between mb-8">
                    <TouchableOpacity
                        onPress={() => {
                            console.log('Profile pressed in Dashboard');
                            onNavigate?.('service-provider-profile');
                        }}
                        className="flex-row items-center gap-4"
                    >
                        <View className="w-14 h-14 rounded-full p-[2px] bg-gradient-to-tr from-[#00FFA3] to-[#007BFF]">
                            <View className="w-full h-full rounded-full bg-[#141A2A] items-center justify-center overflow-hidden">
                                {profileImage ? (
                                    <Image source={{ uri: profileImage }} className="w-full h-full" />
                                ) : (
                                    <Ionicons name="person" size={28} color="#6B7280" />
                                )}
                            </View>
                        </View>
                        <View>
                            <Text className="text-white text-lg font-bold tracking-wide">{userName}</Text>
                            <View className="flex-row items-center gap-1">
                                <View className="w-2 h-2 rounded-full bg-[#00FFA3]" />
                                <Text className="text-[#00FFA3] text-xs font-medium tracking-wider uppercase">
                                    {serviceCategory || 'Service Provider'}
                                </Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                    <View className="flex-row gap-3">
                        <TouchableOpacity
                            onPress={() => onNavigate?.('wallet')}
                            className="w-10 h-10 bg-white/5 rounded-full items-center justify-center border border-white/10 active:bg-white/10"
                        >
                            <Ionicons name="wallet-outline" size={24} color="#00FFA3" />
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => {
                                console.log('Help pressed');
                                onNavigate?.('help');
                            }}
                            className="w-10 h-10 bg-white/5 rounded-full items-center justify-center border border-white/10 active:bg-white/10"
                        >
                            <Ionicons name="help-circle-outline" size={24} color="white" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Status Toggle - Sleek Pill Design */}
                <TouchableOpacity
                    onPress={() => {
                        console.log('Toggle pressed');
                        handleToggleAvailability();
                    }}
                    activeOpacity={0.8}
                    className="w-full"
                >
                    <LinearGradient
                        colors={isAvailable ? ['#00FFA3', '#00D185'] : ['#FF4B4B', '#D13030']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        className="w-full py-3 rounded-full flex-row items-center justify-between px-2 shadow-lg"
                    >
                        <View className="flex-row items-center gap-3 px-4 flex-1">
                            <View className="w-8 h-8 rounded-full bg-white/20 items-center justify-center">
                                <Ionicons
                                    name={isAvailable ? "power" : "power-outline"}
                                    size={18}
                                    color="#FFF"
                                />
                            </View>
                            <Text className="text-white text-base font-bold tracking-wide flex-1" numberOfLines={1}>
                                {isAvailable ? 'ONLINE' : 'OFFLINE'}
                            </Text>
                        </View>
                        <View className="bg-white/20 px-4 py-1.5 rounded-full flex-shrink-0 min-w-[70px] items-center">
                            <Text className="text-white text-[10px] font-bold uppercase">
                                {isAvailable ? 'Active' : 'Inactive'}
                            </Text>
                        </View>
                    </LinearGradient>
                </TouchableOpacity>
            </LinearGradient>

            <ScrollView className="flex-1 px-4 py-6" showsVerticalScrollIndicator={false}>
                {/* Premium Metrics Cards */}
                <View className="flex-row gap-4 mb-8">
                    {metrics.map((m) => (
                        <TouchableOpacity
                            key={m.id}
                            onPress={() => {
                                console.log('Metric pressed:', m.route);
                                onNavigate?.(m.route);
                            }}
                            className="flex-1"
                        >
                            <LinearGradient
                                colors={['#1A2138', '#141A2A']}
                                className="p-4 rounded-2xl border border-white/5 shadow-lg"
                            >
                                <View className="flex-row justify-between items-start mb-3">
                                    <View className={`w-10 h-10 rounded-xl items-center justify-center bg-[${m.color}]/10`}>
                                        <Ionicons name={m.icon as any} size={20} color={m.color} />
                                    </View>
                                    <Ionicons name="chevron-forward" size={16} color="#4B5563" />
                                </View>
                                <Text className="text-gray-400 text-xs font-medium mb-1 uppercase tracking-wider">{m.label}</Text>
                                <Text className="text-white text-2xl font-bold">{m.value}</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Contextual Main Area */}
                {isAvailable ? (
                    <View className="flex-1 items-center justify-center py-8">
                        <View className="items-center justify-center">
                            {/* Ripple Effect Simulation */}
                            {/* <View className="absolute w-64 h-64 rounded-full border border-[#00FFA3]/5 animate-ping" />
                            <View className="absolute w-48 h-48 rounded-full border border-[#00FFA3]/10 animate-ping delay-75" /> */}

                            <View className="w-40 h-40 rounded-full bg-[#00FFA3]/5 items-center justify-center mb-8 backdrop-blur-sm border border-[#00FFA3]/20">
                                <View className="w-24 h-24 rounded-full bg-[#00FFA3]/10 items-center justify-center shadow-[0_0_20px_rgba(0,255,163,0.3)]">
                                    <Ionicons name="radio-outline" size={48} color="#00FFA3" />
                                </View>
                            </View>
                        </View>
                        <Text className="text-white text-xl font-bold mb-2 tracking-wide text-center">Scanning Area...</Text>
                        <Text className="text-gray-400 text-center px-8 text-sm leading-6">
                            We are looking for customers near you. Keep this screen open to receive jobs instantly.
                        </Text>
                    </View>
                ) : (
                    <View className="flex-1 items-center justify-center py-10 opacity-60">
                        <View className="w-32 h-32 rounded-full bg-gray-800/20 items-center justify-center mb-6 border border-gray-700/30">
                            <Ionicons name="moon-outline" size={64} color="#6B7280" />
                        </View>
                        <Text className="text-gray-500 text-lg font-medium">You are currently offline</Text>
                        <Text className="text-gray-600 text-sm mt-2">Go online to start earning</Text>
                    </View>
                )}
            </ScrollView>

            {/* Incoming Job Modal / Bottom Sheet */}
            {selectedBooking && (
                <View className="absolute top-0 bottom-0 left-0 right-0 bg-black/80 z-50 justify-end">
                    <Animated.View
                        entering={SlideInDown}
                        className="bg-[#141A2A] w-full rounded-t-3xl p-6 border-t-2 border-[#00FFA3] shadow-2xl"
                    >
                        <View className="items-center mb-6">
                            <View className="w-16 h-16 bg-[#00FFA3]/20 rounded-full items-center justify-center mb-3 animate-bounce">
                                <Ionicons name="notifications" size={32} color="#00FFA3" />
                            </View>
                            <Text className="text-[#00FFA3] text-base font-bold mb-1 uppercase tracking-wider">NEW JOB REQUEST</Text>
                            <Text className="text-white text-4xl font-bold my-2">{selectedBooking.amount}</Text>
                            <Text className="text-gray-400 text-sm font-medium bg-white/5 px-3 py-1 rounded-full">Cash Payment</Text>
                        </View>

                        <View className="bg-[#0A0F1C] p-4 rounded-xl mb-6">
                            <View className="flex-row items-center gap-3 mb-3">
                                <Ionicons name="person-circle" size={40} color="#6B7280" />
                                <View>
                                    <Text className="text-white text-lg font-bold">{selectedBooking.customer}</Text>
                                    <Text className="text-gray-400">{selectedBooking.service}</Text>
                                </View>
                            </View>
                            <View className="flex-row items-center gap-2 mb-2">
                                <Ionicons name="location" size={20} color="#007BFF" />
                                <Text className="text-gray-300 flex-1">{selectedBooking.address}</Text>
                            </View>
                            <View className="flex-row items-center gap-2">
                                <Ionicons name="navigate" size={20} color="#00FFA3" />
                                <Text className="text-[#00FFA3] font-bold">{selectedBooking.distance} away</Text>
                            </View>
                        </View>

                        <View className="gap-3 pb-4">
                            <TouchableOpacity
                                onPress={() => handleConfirmBooking(selectedBooking)}
                                className="w-full bg-[#00FFA3] py-4 rounded-xl items-center shadow-lg active:scale-95 transform transition"
                            >
                                <Text className="text-black text-xl font-bold">ACCEPT JOB</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={handleIgnoreBooking}
                                className="w-full bg-[#141A2A] border border-gray-700 py-3 rounded-xl items-center"
                            >
                                <Text className="text-gray-400 text-lg font-medium">Skip / Reject</Text>
                            </TouchableOpacity>
                        </View>
                    </Animated.View>
                </View>
            )}
        </View>
    );
}
