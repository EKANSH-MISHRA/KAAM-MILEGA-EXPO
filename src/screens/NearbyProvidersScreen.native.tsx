import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  Dimensions,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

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

const mockProviders: Provider[] = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    service: 'Plumber',
    rating: 4.8,
    distance: '1.2 km',
    price: '₹300/hr',
    lat: 28.6139,
    lng: 77.209,
    phone: '9876543210',
    bio: 'Professional plumber with over 10 years of experience in residential and commercial plumbing. Expert in leak detection, pipe fitting, and bathroom installations.',
    experience: '10+ Years',
    jobsDone: 450,
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    id: 2,
    name: 'Amit Singh',
    service: 'Electrician',
    rating: 4.9,
    distance: '0.8 km',
    price: '₹400/hr',
    lat: 28.6169,
    lng: 77.212,
    phone: '9876543211',
    bio: 'Certified electrician specializing in home wiring, appliance repair, and switchboard installations. Quick and reliable service guaranteed.',
    experience: '8 Years',
    jobsDone: 320,
    image: 'https://randomuser.me/api/portraits/men/45.jpg',
  },
  {
    id: 3,
    name: 'Suresh Patel',
    service: 'Carpenter',
    rating: 4.7,
    distance: '2.1 km',
    price: '₹350/hr',
    lat: 28.6109,
    lng: 77.206,
    phone: '9876543212',
    bio: 'Skilled carpenter for all your furniture needs. Custom furniture making, repairs, and polishing services available.',
    experience: '15 Years',
    jobsDone: 600,
    image: 'https://randomuser.me/api/portraits/men/22.jpg',
  },
  {
    id: 4,
    name: 'Vikram Mehta',
    service: 'Painter',
    rating: 4.6,
    distance: '1.5 km',
    price: '₹250/hr',
    lat: 28.6189,
    lng: 77.214,
    phone: '9876543213',
    bio: 'Expert house painter offering interior and exterior painting services. High-quality finish and timely completion.',
    experience: '5 Years',
    jobsDone: 200,
    image: 'https://randomuser.me/api/portraits/men/18.jpg',
  },
];

interface NearbyProvidersScreenProps {
  onBack: () => void;
  onProviderSelect?: (provider: Provider) => void;
  category?: string;
}

// 💠 SMALL BOUNCE ANIMATED MARKER (<= 30dp height -> no clipping)
const CustomMarker: React.FC<{ provider: Provider; onPress: () => void }> = ({
  provider,
  onPress,
}) => {
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const bounceAnim = Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1.12,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ])
    );
    bounceAnim.start();
    return () => bounceAnim.stop();
  }, [scale]);

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
      <Animated.View
        style={{
          alignItems: 'center',
          transform: [{ scale }],
        }}
      >
        {/* Small circle with avatar */}
        <View
          style={{
            width: 26,          // chhota size
            height: 26,
            borderRadius: 13,
            backgroundColor: '#007BFF',
            padding: 1.5,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.35,
            shadowRadius: 4,
            elevation: 6,
          }}
        >
          <Image
            source={{ uri: provider.image }}
            style={{
              width: 23,
              height: 23,
              borderRadius: 11.5,
            }}
          />
        </View>

        {/* Tiny pointer triangle */}
        <View
          style={{
            marginTop: -1,
            width: 0,
            height: 0,
            borderLeftWidth: 4,
            borderRightWidth: 4,
            borderTopWidth: 5,
            borderLeftColor: 'transparent',
            borderRightColor: 'transparent',
            borderTopColor: '#007BFF',
          }}
        />
      </Animated.View>
    </TouchableOpacity>
  );
};

export default function NearbyProvidersScreen({
  onBack,
  onProviderSelect,
  category,
}: NearbyProvidersScreenProps) {
  return (
    <View className="flex-1 bg-[#0A0F1C]">
      {/* Header */}
      <View className="absolute top-0 left-0 right-0 z-10 pt-12 px-4 pb-4">
        <LinearGradient
          colors={['rgba(10, 15, 28, 0.9)', 'transparent']}
          className="absolute top-0 left-0 right-0 h-32"
        />
        <View className="flex-row items-center justify-between">
          <TouchableOpacity
            onPress={onBack}
            className="w-10 h-10 rounded-full bg-[#141A2A]/80 items-center justify-center backdrop-blur-md border border-white/10 shadow-lg"
          >
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <View className="bg-[#141A2A]/90 px-6 py-2.5 rounded-full backdrop-blur-md border border-white/10 shadow-xl">
            <Text className="text-white font-bold text-base tracking-wide">
              Nearby {category || 'Providers'}
            </Text>
          </View>
          <TouchableOpacity className="w-10 h-10 rounded-full bg-[#007BFF] items-center justify-center shadow-lg shadow-blue-500/50">
            <Ionicons name="options" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Map - 60% of screen */}
      <View style={{ height: height * 0.6 }}>
        <MapView
          provider={PROVIDER_GOOGLE}
          style={{ flex: 1 }}
          initialRegion={{
            latitude: 28.6139,
            longitude: 77.209,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
          customMapStyle={[
            { elementType: 'geometry', stylers: [{ color: '#242f3e' }] },
            { elementType: 'labels.text.fill', stylers: [{ color: '#746855' }] },
            { elementType: 'labels.text.stroke', stylers: [{ color: '#242f3e' }] },
            {
              featureType: 'administrative.locality',
              elementType: 'labels.text.fill',
              stylers: [{ color: '#d59563' }],
            },
            {
              featureType: 'poi',
              elementType: 'labels.text.fill',
              stylers: [{ color: '#d59563' }],
            },
            {
              featureType: 'poi.park',
              elementType: 'geometry',
              stylers: [{ color: '#263c3f' }],
            },
            {
              featureType: 'poi.park',
              elementType: 'labels.text.fill',
              stylers: [{ color: '#6b9a76' }],
            },
            {
              featureType: 'road',
              elementType: 'geometry',
              stylers: [{ color: '#38414e' }],
            },
            {
              featureType: 'road',
              elementType: 'geometry.stroke',
              stylers: [{ color: '#212a37' }],
            },
            {
              featureType: 'road',
              elementType: 'labels.text.fill',
              stylers: [{ color: '#9ca5b3' }],
            },
            {
              featureType: 'road.highway',
              elementType: 'geometry',
              stylers: [{ color: '#746855' }],
            },
            {
              featureType: 'road.highway',
              elementType: 'geometry.stroke',
              stylers: [{ color: '#1f2835' }],
            },
            {
              featureType: 'road.highway',
              elementType: 'labels.text.fill',
              stylers: [{ color: '#f3d19c' }],
            },
            {
              featureType: 'water',
              elementType: 'geometry',
              stylers: [{ color: '#17263c' }],
            },
            {
              featureType: 'water',
              elementType: 'labels.text.fill',
              stylers: [{ color: '#515c6d' }],
            },
            {
              featureType: 'water',
              elementType: 'labels.text.stroke',
              stylers: [{ color: '#17263c' }],
            },
          ]}
        >
          {mockProviders.map((provider) => (
            <Marker
              key={provider.id}
              coordinate={{ latitude: provider.lat, longitude: provider.lng }}
              anchor={{ x: 0.5, y: 1 }}   // bottom center
            >
              <CustomMarker
                provider={provider}
                onPress={() => onProviderSelect && onProviderSelect(provider)}
              />
            </Marker>
          ))}
        </MapView>
      </View>

      {/* Provider List - 40% of screen */}
      <View style={{ height: height * 0.4 }} className="bg-[#0A0F1C]">
        <LinearGradient
          colors={['transparent', '#0A0F1C']}
          className="h-16 absolute -top-16 left-0 right-0"
        />
        <View className="flex-1 rounded-t-3xl bg-[#0A0F1C] border-t border-white/5 shadow-2xl shadow-black">
          <View className="w-12 h-1 bg-gray-700 rounded-full mx-auto mt-3 mb-2" />
          <Text className="text-white font-bold text-lg px-4 mb-3">
            Available Providers
          </Text>
          <FlatList
            data={mockProviders}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 16 }}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => onProviderSelect && onProviderSelect(item)}
                activeOpacity={0.9}
                className="bg-[#141A2A] p-4 rounded-2xl mb-3 border border-gray-800 shadow-lg shadow-black/50"
              >
                <View className="flex-row items-center gap-3">
                  <Image
                    source={{ uri: item.image }}
                    className="w-14 h-14 rounded-full border-2 border-[#007BFF]"
                  />
                  <View className="flex-1">
                    <Text
                      className="text-white font-bold text-base"
                      numberOfLines={1}
                    >
                      {item.name}
                    </Text>
                    <Text className="text-gray-400 text-sm">{item.service}</Text>
                    <View className="flex-row items-center gap-3 mt-1">
                      <View className="flex-row items-center gap-1">
                        <Ionicons name="star" size={12} color="#FBBF24" />
                        <Text className="text-white font-semibold text-xs">
                          {item.rating}
                        </Text>
                      </View>
                      <View className="flex-row items-center gap-1">
                        <Ionicons
                          name="location-outline"
                          size={12}
                          color="#9CA3AF"
                        />
                        <Text className="text-gray-500 text-xs">
                          {item.distance}
                        </Text>
                      </View>
                    </View>
                  </View>
                  <View className="bg-[#007BFF] px-3 py-2 rounded-lg">
                    <Text className="text-white font-bold text-xs">
                      {item.price}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>
      </View>
    </View>
  );
}

