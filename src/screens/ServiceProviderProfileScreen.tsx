import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import { useAuth } from '../context/AuthContext';

interface ServiceProviderProfileScreenProps {
    onBack: () => void;
    onNavigate: (screen: string) => void;
}

export default function ServiceProviderProfileScreen({ onBack, onNavigate }: ServiceProviderProfileScreenProps) {
    const { user, logout, updateProfileImage } = useAuth();

    const pickImage = async () => {
        try {
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [1, 1],
                quality: 0.5,
            });

            if (!result.canceled && result.assets[0].uri) {
                await updateProfileImage(result.assets[0].uri);
                Alert.alert('Success', 'Profile picture updated successfully!');
            }
        } catch (error) {
            Alert.alert('Error', 'Failed to pick image');
        }
    };

    const menuItems = [
        {
            icon: 'person-outline',
            label: 'Edit Profile',
            onPress: () => onNavigate('edit-service-profile') // Assuming a specific edit screen or reuse existing
        },
        {
            icon: 'settings-outline',
            label: 'Settings',
            onPress: () => onNavigate('settings')
        },
        {
            icon: 'document-text-outline',
            label: 'Terms & Privacy',
            onPress: () => Alert.alert('Coming Soon', 'Terms & Privacy feature is coming soon!')
        },
        {
            icon: 'help-circle-outline',
            label: 'Help & Support',
            onPress: () => onNavigate('help')
        },
        {
            icon: 'wallet-outline',
            label: 'Payments & Wallet',
            onPress: () => onNavigate('wallet')
        },
    ];

    return (
        <View className="flex-1 bg-[#0A0F1C]">
            {/* Header */}
            <View className="bg-[#141A2A] px-4 py-4 flex-row items-center justify-between border-b border-white/5">
                <TouchableOpacity
                    onPress={onBack}
                    className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center border border-white/10"
                >
                    <Ionicons name="arrow-back" size={24} color="white" />
                </TouchableOpacity>
                <Text className="text-white text-lg font-bold tracking-wide">Service Provider Profile</Text>
                <View className="w-10" />
            </View>

            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                {/* Profile Info */}
                <LinearGradient
                    colors={['#1A2138', '#0A0F1C']}
                    className="px-4 py-8 items-center border-b border-white/5"
                >
                    <TouchableOpacity onPress={pickImage} className="relative mb-4">
                        <View className="w-28 h-28 rounded-full p-[2px] bg-gradient-to-tr from-[#00FFA3] to-[#007BFF]">
                            <View className="w-full h-full rounded-full bg-[#141A2A] items-center justify-center overflow-hidden">
                                {user?.profileImage ? (
                                    <Image source={{ uri: user.profileImage }} className="w-full h-full" />
                                ) : (
                                    <Text className="text-white text-4xl font-bold">
                                        {user?.name?.[0]?.toUpperCase() || 'U'}
                                    </Text>
                                )}
                            </View>
                        </View>
                        <View className="absolute bottom-0 right-0 w-8 h-8 bg-[#00FFA3] rounded-full items-center justify-center border-2 border-[#0A0F1C]">
                            <Ionicons name="camera" size={16} color="#000" />
                        </View>
                    </TouchableOpacity>

                    <Text className="text-white text-2xl font-bold mb-1 tracking-wide">{user?.name || 'Service Provider'}</Text>
                    <Text className="text-[#00FFA3] text-sm font-medium uppercase tracking-wider mb-4">
                        {user?.role === 'service-provider' ? 'Verified Professional' : 'Service Provider'}
                    </Text>

                    <View className="flex-row gap-4">
                        <View className="items-center bg-[#141A2A] px-6 py-3 rounded-2xl border border-white/5">
                            <Text className="text-white text-lg font-bold">4.8</Text>
                            <Text className="text-gray-400 text-xs uppercase">Rating</Text>
                        </View>
                        <View className="items-center bg-[#141A2A] px-6 py-3 rounded-2xl border border-white/5">
                            <Text className="text-white text-lg font-bold">125</Text>
                            <Text className="text-gray-400 text-xs uppercase">Jobs</Text>
                        </View>
                    </View>
                </LinearGradient>

                {/* Menu Items */}
                <View className="px-4 py-6 space-y-3">
                    {menuItems.map((item, index) => (
                        <Animated.View key={index} entering={FadeIn.delay(index * 50)}>
                            <TouchableOpacity
                                onPress={item.onPress}
                                className="bg-[#141A2A] rounded-2xl p-4 flex-row items-center justify-between border border-white/5 active:bg-[#1A2138]"
                            >
                                <View className="flex-row items-center gap-4">
                                    <View className="w-10 h-10 rounded-full bg-[#00FFA3]/10 items-center justify-center">
                                        <Ionicons name={item.icon as any} size={20} color="#00FFA3" />
                                    </View>
                                    <Text className="text-white font-medium text-base">{item.label}</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={20} color="#4B5563" />
                            </TouchableOpacity>
                        </Animated.View>
                    ))}

                    <Animated.View entering={FadeIn.delay(menuItems.length * 50)}>
                        <TouchableOpacity
                            onPress={logout}
                            className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4 flex-row items-center justify-center gap-2 mt-4 active:bg-red-500/20"
                        >
                            <Ionicons name="log-out-outline" size={20} color="#FF4B4B" />
                            <Text className="text-[#FF4B4B] font-bold">Logout</Text>
                        </TouchableOpacity>
                    </Animated.View>
                </View>
            </ScrollView>
        </View>
    );
}
