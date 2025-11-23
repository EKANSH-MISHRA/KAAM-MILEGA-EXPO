import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Dimensions, Image } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

interface ProviderNavigationScreenProps {
    route?: any; // To receive params
    onBack: () => void;
    onComplete: () => void;
}

const { width, height } = Dimensions.get('window');

export default function ProviderNavigationScreen({ route, onBack, onComplete }: ProviderNavigationScreenProps) {
    const [eta, setEta] = useState('15 min');
    const [distance, setDistance] = useState('4.2 km');

    // Mock data if not passed via route
    const customer = route?.params?.customer || {
        name: 'Rahul Kumar',
        service: 'Tap Repair',
        lat: 19.0760,
        lng: 72.8777,
    };

    const myLocation = {
        latitude: 19.0600,
        longitude: 72.8500,
    };

    const destination = {
        latitude: customer.lat,
        longitude: customer.lng,
    };

    // Mock route coordinates (simple straight line with a bend for visual)
    const routeCoordinates = [
        myLocation,
        { latitude: 19.0650, longitude: 72.8600 },
        { latitude: 19.0700, longitude: 72.8700 },
        destination,
    ];

    return (
        <View className="flex-1 bg-[#0A0F1C]">
            <View className="flex-1 relative">
                <MapView
                    provider={PROVIDER_GOOGLE}
                    style={{ width: width, height: height }}
                    initialRegion={{
                        latitude: (myLocation.latitude + destination.latitude) / 2,
                        longitude: (myLocation.longitude + destination.longitude) / 2,
                        latitudeDelta: 0.05,
                        longitudeDelta: 0.05,
                    }}
                    customMapStyle={[
                        { "elementType": "geometry", "stylers": [{ "color": "#242f3e" }] },
                        { "elementType": "labels.text.fill", "stylers": [{ "color": "#746855" }] },
                        { "elementType": "labels.text.stroke", "stylers": [{ "color": "#242f3e" }] },
                        { "featureType": "administrative.locality", "elementType": "labels.text.fill", "stylers": [{ "color": "#d59563" }] },
                        { "featureType": "poi", "elementType": "labels.text.fill", "stylers": [{ "color": "#d59563" }] },
                        { "featureType": "poi.park", "elementType": "geometry", "stylers": [{ "color": "#263c3f" }] },
                        { "featureType": "poi.park", "elementType": "labels.text.fill", "stylers": [{ "color": "#6b9a76" }] },
                        { "featureType": "road", "elementType": "geometry", "stylers": [{ "color": "#38414e" }] },
                        { "featureType": "road", "elementType": "geometry.stroke", "stylers": [{ "color": "#212a37" }] },
                        { "featureType": "road", "elementType": "labels.text.fill", "stylers": [{ "color": "#9ca5b3" }] },
                        { "featureType": "road.highway", "elementType": "geometry", "stylers": [{ "color": "#746855" }] },
                        { "featureType": "road.highway", "elementType": "geometry.stroke", "stylers": [{ "color": "#1f2835" }] },
                        { "featureType": "road.highway", "elementType": "labels.text.fill", "stylers": [{ "color": "#f3d19c" }] },
                        { "featureType": "transit", "elementType": "geometry", "stylers": [{ "color": "#2f3948" }] },
                        { "featureType": "transit.station", "elementType": "labels.text.fill", "stylers": [{ "color": "#d59563" }] },
                        { "featureType": "water", "elementType": "geometry", "stylers": [{ "color": "#17263c" }] },
                        { "featureType": "water", "elementType": "labels.text.fill", "stylers": [{ "color": "#515c6d" }] },
                        { "featureType": "water", "elementType": "labels.text.stroke", "stylers": [{ "color": "#17263c" }] }
                    ]}
                >
                    <Marker coordinate={myLocation} title="My Location">
                        <View className="w-6 h-6 bg-[#007BFF] rounded-full border-2 border-white items-center justify-center">
                            <View className="w-2 h-2 bg-white rounded-full" />
                        </View>
                    </Marker>

                    <Marker coordinate={destination} title={customer.name} description={customer.service}>
                        <View className="w-10 h-10 bg-[#00FFA3] rounded-full border-2 border-white items-center justify-center">
                            <Ionicons name="person" size={20} color="black" />
                        </View>
                    </Marker>

                    <Polyline
                        coordinates={routeCoordinates}
                        strokeColor="#007BFF"
                        strokeWidth={4}
                    />
                </MapView>

                {/* Top Bar */}
                <SafeAreaView className="absolute top-0 left-0 right-0 p-4">
                    <View className="flex-row justify-between items-start">
                        <TouchableOpacity
                            onPress={onBack}
                            className="w-10 h-10 bg-black/50 rounded-full items-center justify-center"
                        >
                            <Ionicons name="arrow-back" size={24} color="white" />
                        </TouchableOpacity>

                        <View className="bg-black/80 px-4 py-2 rounded-full flex-row items-center gap-2">
                            <Ionicons name="navigate" size={16} color="#00FFA3" />
                            <Text className="text-white font-bold">{distance} • {eta}</Text>
                        </View>
                    </View>
                </SafeAreaView>

                {/* Bottom Card */}
                <View className="absolute bottom-0 left-0 right-0 bg-[#141A2A] rounded-t-3xl p-6 shadow-2xl">
                    <View className="flex-row items-center gap-4 mb-6">
                        <View className="w-14 h-14 bg-[#0A0F1C] rounded-full items-center justify-center border border-gray-700">
                            <Ionicons name="person" size={24} color="white" />
                        </View>
                        <View className="flex-1">
                            <Text className="text-white text-lg font-bold">{customer.name}</Text>
                            <Text className="text-[#00FFA3] font-medium">{customer.service}</Text>
                        </View>
                        <TouchableOpacity className="w-10 h-10 bg-[#007BFF]/20 rounded-full items-center justify-center">
                            <Ionicons name="call" size={20} color="#007BFF" />
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity
                        onPress={onComplete}
                        className="w-full bg-[#00FFA3] py-4 rounded-xl items-center flex-row justify-center gap-2"
                    >
                        <Ionicons name="checkmark-circle" size={24} color="black" />
                        <Text className="text-black font-bold text-lg">Complete Job</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}
