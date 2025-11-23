import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, Dimensions, Linking, Modal, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import MapView, { Marker } from 'react-native-maps';

const { width } = Dimensions.get('window');

interface Provider {
    id: number;
    name: string;
    service: string;
    rating: number;
    distance: string;
    price: string;
    lat: number;
    lng: number;
    phone: string;
    bio: string;
    experience: string;
    jobsDone: number;
    image: string;
}

interface ProviderDetailsScreenProps {
    provider: Provider;
    onBack: () => void;
    onBook: (provider: Provider, date: Date, time: string) => void;
}

export default function ProviderDetailsScreen({ provider, onBack, onBook }: ProviderDetailsScreenProps) {
    const [showBookingModal, setShowBookingModal] = useState(false);
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedTimeSlot, setSelectedTimeSlot] = useState('10:00 AM');

    const timeSlots = [
        '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
        '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM',
        '05:00 PM', '06:00 PM'
    ];

    // Generate next 7 days
    const dates = Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() + i);
        return d;
    });

    const handleCall = () => {
        Linking.openURL(`tel:${provider.phone}`);
    };

    const handleConfirmBooking = () => {
        setShowBookingModal(false);
        onBook(provider, selectedDate, selectedTimeSlot);
    };

    return (
        <View className="flex-1 bg-[#0A0F1C]">
            <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
                {/* Hero Image Section */}
                <View className="relative h-72">
                    <Image
                        source={{ uri: provider.image }}
                        className="w-full h-full"
                        resizeMode="cover"
                    />
                    <LinearGradient
                        colors={['transparent', '#0A0F1C']}
                        className="absolute bottom-0 left-0 right-0 h-32"
                    />

                    {/* Header Actions */}
                    <View className="absolute top-12 left-4 right-4 flex-row justify-between items-center">
                        <TouchableOpacity
                            onPress={onBack}
                            className="w-10 h-10 rounded-full bg-black/30 backdrop-blur-md items-center justify-center border border-white/10"
                        >
                            <Ionicons name="arrow-back" size={24} color="white" />
                        </TouchableOpacity>
                        <TouchableOpacity
                            className="w-10 h-10 rounded-full bg-black/30 backdrop-blur-md items-center justify-center border border-white/10"
                        >
                            <Ionicons name="heart-outline" size={24} color="white" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Profile Info */}
                <View className="px-6 -mt-12">
                    <View className="flex-row justify-between items-end mb-4">
                        <View>
                            <Text className="text-white text-3xl font-bold mb-1">{provider.name}</Text>
                            <Text className="text-[#007BFF] text-lg font-semibold">{provider.service}</Text>
                        </View>
                        <View className="bg-[#007BFF]/20 px-3 py-1 rounded-lg border border-[#007BFF]/30">
                            <Text className="text-[#007BFF] font-bold">{provider.price}</Text>
                        </View>
                    </View>

                    {/* Stats Row */}
                    <View className="flex-row justify-between bg-[#141A2A] p-4 rounded-2xl mb-8 border border-gray-800">
                        <View className="items-center flex-1 border-r border-gray-800">
                            <View className="flex-row items-center gap-1 mb-1">
                                <Ionicons name="star" size={16} color="#FBBF24" />
                                <Text className="text-white font-bold text-lg">{provider.rating}</Text>
                            </View>
                            <Text className="text-gray-500 text-xs">Rating</Text>
                        </View>
                        <View className="items-center flex-1 border-r border-gray-800">
                            <Text className="text-white font-bold text-lg mb-1">{provider.jobsDone}+</Text>
                            <Text className="text-gray-500 text-xs">Jobs Done</Text>
                        </View>
                        <View className="items-center flex-1">
                            <Text className="text-white font-bold text-lg mb-1">{provider.experience}</Text>
                            <Text className="text-gray-500 text-xs">Experience</Text>
                        </View>
                    </View>

                    {/* About Section */}
                    <View className="mb-8">
                        <Text className="text-white text-xl font-bold mb-3">About</Text>
                        <Text className="text-gray-400 leading-6 text-base">
                            {provider.bio}
                        </Text>
                    </View>

                    {/* Location Preview */}
                    <View className="mb-8">
                        <Text className="text-white text-xl font-bold mb-3">Location</Text>
                        <View className="h-48 rounded-2xl overflow-hidden border border-gray-800">
                            <MapView
                                style={{ flex: 1 }}
                                initialRegion={{
                                    latitude: provider.lat,
                                    longitude: provider.lng,
                                    latitudeDelta: 0.01,
                                    longitudeDelta: 0.01,
                                }}
                                scrollEnabled={false}
                                zoomEnabled={false}
                                customMapStyle={[
                                    { "elementType": "geometry", "stylers": [{ "color": "#242f3e" }] },
                                    { "elementType": "labels.text.fill", "stylers": [{ "color": "#746855" }] },
                                    { "elementType": "labels.text.stroke", "stylers": [{ "color": "#242f3e" }] },
                                    { "featureType": "administrative.locality", "elementType": "labels.text.fill", "stylers": [{ "color": "#d59563" }] },
                                ]}
                            >
                                <Marker coordinate={{ latitude: provider.lat, longitude: provider.lng }}>
                                    <View className="w-8 h-8 rounded-full bg-[#007BFF] items-center justify-center border-2 border-white">
                                        <Ionicons name="location" size={16} color="white" />
                                    </View>
                                </Marker>
                            </MapView>
                            <View className="absolute bottom-2 left-2 bg-black/60 px-3 py-1 rounded-lg backdrop-blur-sm">
                                <Text className="text-white text-xs">{provider.distance} away</Text>
                            </View>
                        </View>
                    </View>

                    {/* Reviews Preview (Mock) */}
                    <View className="mb-8">
                        <View className="flex-row justify-between items-center mb-3">
                            <Text className="text-white text-xl font-bold">Reviews</Text>
                            <TouchableOpacity>
                                <Text className="text-[#007BFF]">See All</Text>
                            </TouchableOpacity>
                        </View>
                        <View className="bg-[#141A2A] p-4 rounded-2xl border border-gray-800">
                            <View className="flex-row justify-between mb-2">
                                <Text className="text-white font-semibold">Rahul Gupta</Text>
                                <Text className="text-gray-500 text-xs">2 days ago</Text>
                            </View>
                            <View className="flex-row mb-2">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Ionicons key={star} name="star" size={14} color="#FBBF24" />
                                ))}
                            </View>
                            <Text className="text-gray-400 text-sm">
                                Great service! Arrived on time and fixed the issue quickly. Highly recommended.
                            </Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Sticky Bottom Bar */}
            <View className="absolute bottom-0 left-0 right-0 bg-[#0A0F1C]/95 backdrop-blur-lg border-t border-gray-800 p-4 pb-8">
                <View className="flex-row gap-4">
                    <TouchableOpacity
                        onPress={handleCall}
                        className="flex-1 bg-green-600 py-4 rounded-xl flex-row items-center justify-center gap-2 shadow-lg shadow-green-500/20"
                    >
                        <Ionicons name="call" size={24} color="white" />
                        <Text className="text-white font-bold text-lg">Call Now</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => setShowBookingModal(true)}
                        className="flex-1 bg-[#007BFF] py-4 rounded-xl flex-row items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
                    >
                        <Ionicons name="calendar" size={24} color="white" />
                        <Text className="text-white font-bold text-lg">Book Now</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Booking Modal */}
            <Modal
                visible={showBookingModal}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setShowBookingModal(false)}
            >
                <View className="flex-1 bg-black/60 justify-end">
                    <View className="bg-[#141A2A] rounded-t-3xl p-6 h-[70%]">
                        <View className="flex-row justify-between items-center mb-6">
                            <Text className="text-white text-2xl font-bold">Schedule Service</Text>
                            <TouchableOpacity onPress={() => setShowBookingModal(false)}>
                                <Ionicons name="close-circle" size={32} color="#4B5563" />
                            </TouchableOpacity>
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}>
                            {/* Date Selection */}
                            <Text className="text-gray-400 font-semibold mb-4">Select Date</Text>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6">
                                {dates.map((date, index) => {
                                    const isSelected = date.toDateString() === selectedDate.toDateString();
                                    return (
                                        <TouchableOpacity
                                            key={index}
                                            onPress={() => setSelectedDate(date)}
                                            className={`mr-3 p-4 rounded-2xl items-center w-20 border ${isSelected ? 'bg-[#007BFF] border-[#007BFF]' : 'bg-[#0A0F1C] border-gray-800'}`}
                                        >
                                            <Text className={`text-sm font-medium mb-1 ${isSelected ? 'text-white' : 'text-gray-400'}`}>
                                                {date.toLocaleDateString('en-US', { weekday: 'short' })}
                                            </Text>
                                            <Text className={`text-xl font-bold ${isSelected ? 'text-white' : 'text-white'}`}>
                                                {date.getDate()}
                                            </Text>
                                        </TouchableOpacity>
                                    );
                                })}
                            </ScrollView>

                            {/* Time Selection */}
                            <Text className="text-gray-400 font-semibold mb-4">Select Time</Text>
                            <View className="flex-row flex-wrap gap-3 mb-8">
                                {timeSlots.map((time, index) => {
                                    const isSelected = time === selectedTimeSlot;
                                    return (
                                        <TouchableOpacity
                                            key={index}
                                            onPress={() => setSelectedTimeSlot(time)}
                                            className={`px-4 py-3 rounded-xl border ${isSelected ? 'bg-[#007BFF] border-[#007BFF]' : 'bg-[#0A0F1C] border-gray-800'}`}
                                        >
                                            <Text className={`font-medium ${isSelected ? 'text-white' : 'text-gray-400'}`}>
                                                {time}
                                            </Text>
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>
                        </ScrollView>

                        {/* Confirm Button */}
                        <TouchableOpacity
                            onPress={handleConfirmBooking}
                            className="w-full bg-[#007BFF] py-4 rounded-xl flex-row items-center justify-center gap-2 shadow-lg shadow-blue-500/20 mb-4"
                        >
                            <Text className="text-white font-bold text-lg">Confirm Booking</Text>
                            <Ionicons name="arrow-forward" size={24} color="white" />
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
}
