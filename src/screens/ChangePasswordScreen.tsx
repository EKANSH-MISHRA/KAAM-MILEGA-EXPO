import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

interface ChangePasswordScreenProps {
    onBack: () => void;
}

export default function ChangePasswordScreen({ onBack }: ChangePasswordScreenProps) {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState({
        current: false,
        new: false,
        confirm: false,
    });

    const handleSave = () => {
        if (!currentPassword || !newPassword || !confirmPassword) {
            Alert.alert('Error', 'All fields are required');
            return;
        }

        if (newPassword !== confirmPassword) {
            Alert.alert('Error', 'New passwords do not match');
            return;
        }

        if (newPassword.length < 6) {
            Alert.alert('Error', 'Password must be at least 6 characters long');
            return;
        }

        // Mock API call
        setTimeout(() => {
            Alert.alert('Success', 'Password changed successfully!', [
                { text: 'OK', onPress: onBack },
            ]);
        }, 1000);
    };

    const toggleShowPassword = (field: 'current' | 'new' | 'confirm') => {
        setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
    };

    return (
        <View className="flex-1 bg-[#0A0F1C]">
            <SafeAreaView edges={['top']} className="flex-1">
                <View className="px-4 py-4 flex-row items-center justify-between border-b border-gray-800">
                    <TouchableOpacity
                        onPress={onBack}
                        className="w-10 h-10 rounded-full bg-[#141A2A] items-center justify-center"
                    >
                        <Ionicons name="arrow-back" size={24} color="white" />
                    </TouchableOpacity>
                    <Text className="text-white text-xl font-semibold">Change Password</Text>
                    <TouchableOpacity onPress={handleSave}>
                        <Text className="text-[#007BFF] font-semibold text-lg">Save</Text>
                    </TouchableOpacity>
                </View>

                <ScrollView className="flex-1 px-4 py-6">
                    <View className="space-y-6">
                        <View>
                            <Text className="text-gray-400 mb-2 font-medium">Current Password</Text>
                            <View className="bg-[#141A2A] rounded-xl px-4 py-3 border border-gray-700 focus:border-[#007BFF] flex-row items-center justify-between">
                                <TextInput
                                    value={currentPassword}
                                    onChangeText={setCurrentPassword}
                                    placeholder="Enter current password"
                                    placeholderTextColor="#6B7280"
                                    secureTextEntry={!showPassword.current}
                                    className="text-white text-base flex-1"
                                />
                                <TouchableOpacity onPress={() => toggleShowPassword('current')}>
                                    <Ionicons
                                        name={showPassword.current ? 'eye-off-outline' : 'eye-outline'}
                                        size={20}
                                        color="#6B7280"
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>

                        <View>
                            <Text className="text-gray-400 mb-2 font-medium">New Password</Text>
                            <View className="bg-[#141A2A] rounded-xl px-4 py-3 border border-gray-700 focus:border-[#007BFF] flex-row items-center justify-between">
                                <TextInput
                                    value={newPassword}
                                    onChangeText={setNewPassword}
                                    placeholder="Enter new password"
                                    placeholderTextColor="#6B7280"
                                    secureTextEntry={!showPassword.new}
                                    className="text-white text-base flex-1"
                                />
                                <TouchableOpacity onPress={() => toggleShowPassword('new')}>
                                    <Ionicons
                                        name={showPassword.new ? 'eye-off-outline' : 'eye-outline'}
                                        size={20}
                                        color="#6B7280"
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>

                        <View>
                            <Text className="text-gray-400 mb-2 font-medium">Confirm New Password</Text>
                            <View className="bg-[#141A2A] rounded-xl px-4 py-3 border border-gray-700 focus:border-[#007BFF] flex-row items-center justify-between">
                                <TextInput
                                    value={confirmPassword}
                                    onChangeText={setConfirmPassword}
                                    placeholder="Confirm new password"
                                    placeholderTextColor="#6B7280"
                                    secureTextEntry={!showPassword.confirm}
                                    className="text-white text-base flex-1"
                                />
                                <TouchableOpacity onPress={() => toggleShowPassword('confirm')}>
                                    <Ionicons
                                        name={showPassword.confirm ? 'eye-off-outline' : 'eye-outline'}
                                        size={20}
                                        color="#6B7280"
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}
