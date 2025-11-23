import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Switch, ScrollView, Alert, TextInput, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';

interface SettingsScreenProps {
    onBack: () => void;
    onNavigate: (screen: string) => void;
}

export default function SettingsScreen({ onBack, onNavigate }: SettingsScreenProps) {
    const { logout } = useAuth();
    const [notifications, setNotifications] = useState(true);
    const [darkMode, setDarkMode] = useState(true);
    const [location, setLocation] = useState(true);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [password, setPassword] = useState('');

    const handleDeleteAccount = () => {
        if (password === '123456') { // Mock password check
            setShowDeleteModal(false);
            Alert.alert(
                'Account Deleted',
                'Your account has been successfully deleted.',
                [
                    {
                        text: 'OK',
                        onPress: () => {
                            logout();
                        },
                    },
                ]
            );
        } else {
            Alert.alert('Error', 'Incorrect password');
        }
    };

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
                    <Text className="text-white text-xl font-semibold">Settings</Text>
                </View>

                <ScrollView className="flex-1 px-4 py-4">
                    <Text className="text-gray-400 text-sm mb-2 uppercase font-semibold">General</Text>
                    <View className="bg-[#141A2A] rounded-2xl overflow-hidden mb-6">
                        {/* ... (switches remain same) ... */}
                        <View className="flex-row items-center justify-between p-4 border-b border-gray-800">
                            <View className="flex-row items-center gap-3">
                                <View className="w-8 h-8 rounded-full bg-blue-500/10 items-center justify-center">
                                    <Ionicons name="notifications-outline" size={18} color="#3B82F6" />
                                </View>
                                <Text className="text-white font-medium">Notifications</Text>
                            </View>
                            <Switch
                                value={notifications}
                                onValueChange={setNotifications}
                                trackColor={{ false: '#374151', true: '#3B82F6' }}
                                thumbColor={notifications ? '#FFFFFF' : '#9CA3AF'}
                            />
                        </View>
                        <View className="flex-row items-center justify-between p-4 border-b border-gray-800">
                            <View className="flex-row items-center gap-3">
                                <View className="w-8 h-8 rounded-full bg-purple-500/10 items-center justify-center">
                                    <Ionicons name="moon-outline" size={18} color="#A855F7" />
                                </View>
                                <Text className="text-white font-medium">Dark Mode</Text>
                            </View>
                            <Switch
                                value={darkMode}
                                onValueChange={setDarkMode}
                                trackColor={{ false: '#374151', true: '#A855F7' }}
                                thumbColor={darkMode ? '#FFFFFF' : '#9CA3AF'}
                            />
                        </View>
                        <View className="flex-row items-center justify-between p-4">
                            <View className="flex-row items-center gap-3">
                                <View className="w-8 h-8 rounded-full bg-green-500/10 items-center justify-center">
                                    <Ionicons name="location-outline" size={18} color="#10B981" />
                                </View>
                                <Text className="text-white font-medium">Location Services</Text>
                            </View>
                            <Switch
                                value={location}
                                onValueChange={setLocation}
                                trackColor={{ false: '#374151', true: '#10B981' }}
                                thumbColor={location ? '#FFFFFF' : '#9CA3AF'}
                            />
                        </View>
                    </View>

                    <Text className="text-gray-400 text-sm mb-2 uppercase font-semibold">Account</Text>
                    <View className="bg-[#141A2A] rounded-2xl overflow-hidden mb-6">
                        <TouchableOpacity
                            onPress={() => onNavigate('edit-profile')}
                            className="flex-row items-center justify-between p-4 border-b border-gray-800"
                        >
                            <View className="flex-row items-center gap-3">
                                <View className="w-8 h-8 rounded-full bg-orange-500/10 items-center justify-center">
                                    <Ionicons name="person-outline" size={18} color="#F97316" />
                                </View>
                                <Text className="text-white font-medium">Edit Profile</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color="#6B7280" />
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => onNavigate('change-password')}
                            className="flex-row items-center justify-between p-4 border-b border-gray-800"
                        >
                            <View className="flex-row items-center gap-3">
                                <View className="w-8 h-8 rounded-full bg-pink-500/10 items-center justify-center">
                                    <Ionicons name="lock-closed-outline" size={18} color="#EC4899" />
                                </View>
                                <Text className="text-white font-medium">Change Password</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color="#6B7280" />
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => setShowDeleteModal(true)}
                            className="flex-row items-center justify-between p-4"
                        >
                            <View className="flex-row items-center gap-3">
                                <View className="w-8 h-8 rounded-full bg-red-500/10 items-center justify-center">
                                    <Ionicons name="trash-outline" size={18} color="#EF4444" />
                                </View>
                                <Text className="text-red-500 font-medium">Delete Account</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color="#6B7280" />
                        </TouchableOpacity>
                    </View>
                </ScrollView>

                <Modal
                    visible={showDeleteModal}
                    transparent
                    animationType="fade"
                    onRequestClose={() => setShowDeleteModal(false)}
                >
                    <View className="flex-1 bg-black/50 items-center justify-center p-4">
                        <View className="bg-[#141A2A] w-full max-w-sm rounded-2xl p-6">
                            <Text className="text-white text-xl font-bold mb-2">Delete Account</Text>
                            <Text className="text-gray-400 mb-4">
                                Are you sure you want to delete your account? This action cannot be undone.
                                Please enter your password to confirm.
                            </Text>
                            <TextInput
                                value={password}
                                onChangeText={setPassword}
                                placeholder="Enter Password"
                                placeholderTextColor="#6B7280"
                                secureTextEntry
                                className="bg-[#0A0F1C] text-white p-3 rounded-xl mb-4 border border-gray-700"
                            />
                            <View className="flex-row gap-3">
                                <TouchableOpacity
                                    onPress={() => setShowDeleteModal(false)}
                                    className="flex-1 bg-gray-700 py-3 rounded-xl items-center"
                                >
                                    <Text className="text-white font-semibold">Cancel</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={handleDeleteAccount}
                                    className="flex-1 bg-red-500 py-3 rounded-xl items-center"
                                >
                                    <Text className="text-white font-semibold">Delete</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Modal>
            </SafeAreaView>
        </View>
    );
}
