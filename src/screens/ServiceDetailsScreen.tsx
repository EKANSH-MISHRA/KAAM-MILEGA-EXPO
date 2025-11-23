import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import * as ImagePicker from 'expo-image-picker';
import { services } from '../data/mockData';

interface ServiceDetailsScreenProps {
    onBack: () => void;
    onSubmit: (data: any) => void;
    initialData?: any;
}

export default function ServiceDetailsScreen({ onBack, onSubmit, initialData }: ServiceDetailsScreenProps) {
    const [category, setCategory] = useState('');
    const [experience, setExperience] = useState('');
    const [rate, setRate] = useState('');
    const [bio, setBio] = useState('');
    const [profileImage, setProfileImage] = useState<string | null>(null);
    const [showServiceDropdown, setShowServiceDropdown] = useState(false);

    useEffect(() => {
        if (initialData) {
            setCategory(initialData.serviceCategory || '');
            setExperience(initialData.experienceYears?.toString() || '');
            setRate(initialData.hourlyRate?.toString() || '');
            setBio(initialData.providerBio || '');
            setProfileImage(initialData.profileImage || null);
        }
    }, [initialData]);

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.7,
        });

        if (!result.canceled) {
            setProfileImage(result.assets[0].uri);
        }
    };

    const canContinue = category && experience && rate && bio;
    const isEditing = !!initialData;

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1 bg-[#0A0F1C]">
            <View className="bg-[#141A2A] px-4 py-4 flex-row items-center justify-between">
                <TouchableOpacity onPress={onBack} className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center">
                    <Ionicons name="arrow-back" size={24} color="white" />
                </TouchableOpacity>
                <Text className="text-white text-lg font-semibold">{isEditing ? 'Edit Profile' : 'Service Details'}</Text>
                <View className="w-10" />
            </View>

            <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false}>
                <Animated.View entering={FadeIn} className="space-y-4 py-4">
                    <View className="items-center mb-4">
                        <TouchableOpacity onPress={pickImage} className="w-24 h-24 rounded-full bg-[#141A2A] items-center justify-center overflow-hidden border-2 border-[#007BFF]">
                            {profileImage ? (
                                <Image source={{ uri: profileImage }} className="w-full h-full" />
                            ) : (
                                <Ionicons name="camera" size={32} color="#6B7280" />
                            )}
                        </TouchableOpacity>
                        <Text className="text-[#007BFF] mt-2 font-medium">Upload Profile Photo</Text>
                    </View>

                    <View className="bg-[#141A2A] rounded-2xl p-4 z-50">
                        <Text className="text-white mb-2 font-semibold">Service Category *</Text>
                        <TouchableOpacity
                            onPress={() => setShowServiceDropdown(!showServiceDropdown)}
                            className="bg-[#0A0F1C] px-4 py-3 rounded-xl flex-row justify-between items-center"
                        >
                            <Text className={category ? 'text-white' : 'text-gray-500'}>
                                {category || 'Select your service'}
                            </Text>
                            <Ionicons name="chevron-down" size={20} color="#6B7280" />
                        </TouchableOpacity>

                        {showServiceDropdown && (
                            <View className="mt-2 bg-[#0A0F1C] rounded-xl max-h-48 overflow-hidden">
                                <ScrollView nestedScrollEnabled>
                                    {services.map((service) => (
                                        <TouchableOpacity
                                            key={service}
                                            onPress={() => {
                                                setCategory(service);
                                                setShowServiceDropdown(false);
                                            }}
                                            className="px-4 py-3 border-b border-gray-800"
                                        >
                                            <Text className="text-white">{service}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </ScrollView>
                            </View>
                        )}
                    </View>

                    <View className="bg-[#141A2A] rounded-2xl p-4">
                        <Text className="text-white mb-2 font-semibold">Experience (Years) *</Text>
                        <TextInput
                            value={experience}
                            onChangeText={setExperience}
                            placeholder="e.g., 5"
                            placeholderTextColor="#6B7280"
                            keyboardType="numeric"
                            className="bg-[#0A0F1C] text-white px-4 py-3 rounded-xl"
                        />
                    </View>

                    <View className="bg-[#141A2A] rounded-2xl p-4">
                        <Text className="text-white mb-2 font-semibold">Hourly Rate (₹) *</Text>
                        <TextInput
                            value={rate}
                            onChangeText={setRate}
                            placeholder="e.g., 500"
                            placeholderTextColor="#6B7280"
                            keyboardType="numeric"
                            className="bg-[#0A0F1C] text-white px-4 py-3 rounded-xl"
                        />
                    </View>

                    <View className="bg-[#141A2A] rounded-2xl p-4">
                        <Text className="text-white mb-2 font-semibold">About You *</Text>
                        <TextInput
                            value={bio}
                            onChangeText={setBio}
                            placeholder="Describe your skills and experience..."
                            placeholderTextColor="#6B7280"
                            multiline
                            numberOfLines={4}
                            textAlignVertical="top"
                            className="bg-[#0A0F1C] text-white px-4 py-3 rounded-xl min-h-[100px]"
                        />
                    </View>

                    <TouchableOpacity
                        disabled={!canContinue}
                        onPress={() => onSubmit({
                            serviceCategory: category,
                            experienceYears: parseInt(experience),
                            hourlyRate: parseInt(rate),
                            providerBio: bio,
                            profileImage,
                            availability: 'Available',
                            rating: initialData?.rating || 0,
                            reviews: initialData?.reviews || 0,
                        })}
                        className={`w-full ${canContinue ? 'bg-[#007BFF]' : 'bg-[#007BFF]/40'} py-4 rounded-xl items-center mb-8`}
                    >
                        <Text className="text-white font-semibold text-lg">{isEditing ? 'Update Profile' : 'Continue'}</Text>
                    </TouchableOpacity>
                </Animated.View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
