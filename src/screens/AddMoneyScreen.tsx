import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, Image, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Sharing from 'expo-sharing';
import * as Clipboard from 'expo-clipboard';
import { useAuth } from '../context/AuthContext';

interface AddMoneyScreenProps {
    onBack: () => void;
}

export default function AddMoneyScreen({ onBack }: AddMoneyScreenProps) {
    const { user, updateProfile } = useAuth();
    const [amount, setAmount] = useState('');
    const platformUpiId = "kaammilega@upi";

    const quickAmounts = ['100', '500', '1000', '2000'];

    const handleCopyUpi = async () => {
        await Clipboard.setStringAsync(platformUpiId);
        Alert.alert('Copied', 'UPI ID copied to clipboard');
    };

    const handleDownloadQr = () => {
        Alert.alert('Download', 'QR Code saved to gallery (Simulated)');
    };

    const handlePaymentSubmitted = async () => {
        if (!amount) {
            Alert.alert('Error', 'Please enter the amount you paid');
            return;
        }

        const numericAmount = parseFloat(amount);
        if (isNaN(numericAmount) || numericAmount <= 0) {
            Alert.alert('Error', 'Please enter a valid amount');
            return;
        }

        try {
            const currentBalance = user?.wallet_balance || 0;
            const newBalance = currentBalance + numericAmount;

            const { error } = await updateProfile({ wallet_balance: newBalance });

            if (error) throw error;

            Alert.alert('Success', `₹${amount} added to your wallet!`);
            onBack();
        } catch (error) {
            console.error('Error adding money:', error);
            Alert.alert('Error', 'Failed to update wallet balance');
        }
    };

    return (
        <View className="flex-1 bg-[#0A0F1C]">
            <SafeAreaView edges={['top']} className="flex-1">
                {/* Header */}
                <View className="px-4 py-4 flex-row items-center gap-3 border-b border-white/5">
                    <TouchableOpacity
                        onPress={onBack}
                        className="w-10 h-10 rounded-full bg-[#141A2A] items-center justify-center border border-white/10"
                    >
                        <Ionicons name="arrow-back" size={24} color="white" />
                    </TouchableOpacity>
                    <Text className="text-white text-xl font-bold tracking-wide">Add Money</Text>
                </View>

                <ScrollView className="flex-1 px-4 py-6">
                    {/* Instructions */}
                    <View className="bg-[#141A2A] p-4 rounded-2xl border border-white/10 mb-6">
                        <View className="flex-row items-start gap-3">
                            <Ionicons name="information-circle" size={24} color="#00FFA3" />
                            <View className="flex-1">
                                <Text className="text-white font-bold text-lg mb-1">How to Add Money?</Text>
                                <Text className="text-gray-400 text-sm leading-5">
                                    1. Scan the QR code below or copy the UPI ID.
                                    {'\n'}2. Pay the amount using any UPI app (GPay, PhonePe, Paytm).
                                    {'\n'}3. Enter the amount you paid below and submit.
                                </Text>
                            </View>
                        </View>
                    </View>

                    {/* Platform QR Code Section */}
                    <View className="items-center mb-8">
                        <View className="bg-white p-4 rounded-3xl mb-4 shadow-lg">
                            {/* Placeholder for QR Code - In real app, use a QR generation library or static image */}
                            <View className="w-48 h-48 bg-white items-center justify-center border-2 border-dashed border-gray-300 rounded-xl">
                                <Ionicons name="qr-code" size={100} color="black" />
                                <Text className="text-black font-bold mt-2">PLATFORM QR</Text>
                            </View>
                        </View>

                        <View className="flex-row gap-4">
                            <TouchableOpacity
                                onPress={handleDownloadQr}
                                className="flex-row items-center gap-2 bg-[#141A2A] px-4 py-2 rounded-full border border-white/10"
                            >
                                <Ionicons name="download-outline" size={18} color="#00FFA3" />
                                <Text className="text-white font-medium">Download QR</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={handleCopyUpi}
                                className="flex-row items-center gap-2 bg-[#141A2A] px-4 py-2 rounded-full border border-white/10"
                            >
                                <Ionicons name="copy-outline" size={18} color="#00FFA3" />
                                <Text className="text-white font-medium">Copy UPI ID</Text>
                            </TouchableOpacity>
                        </View>
                        <Text className="text-gray-500 text-xs mt-2">{platformUpiId}</Text>
                    </View>

                    {/* Amount Input */}
                    <View className="mb-8">
                        <Text className="text-gray-400 text-sm font-medium mb-3 uppercase tracking-wider">Enter Paid Amount</Text>
                        <View className="flex-row items-center bg-[#141A2A] rounded-2xl border border-white/10 px-4 py-2">
                            <Text className="text-white text-3xl font-bold mr-2">₹</Text>
                            <TextInput
                                value={amount}
                                onChangeText={setAmount}
                                placeholder="0"
                                placeholderTextColor="#4B5563"
                                keyboardType="numeric"
                                className="flex-1 text-white text-3xl font-bold py-3"
                            />
                        </View>

                        {/* Quick Amounts */}
                        <View className="flex-row gap-3 mt-4">
                            {quickAmounts.map((amt) => (
                                <TouchableOpacity
                                    key={amt}
                                    onPress={() => setAmount(amt)}
                                    className="bg-[#141A2A] border border-white/10 px-4 py-2 rounded-full"
                                >
                                    <Text className="text-[#00FFA3] font-bold">+ ₹{amt}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                </ScrollView>

                {/* Footer Button */}
                <View className="p-4 border-t border-white/5 bg-[#0A0F1C]">
                    <TouchableOpacity
                        onPress={handlePaymentSubmitted}
                        className="w-full"
                    >
                        <LinearGradient
                            colors={['#00FFA3', '#00D185']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            className="py-4 rounded-xl items-center shadow-lg"
                        >
                            <Text className="text-[#0A0F1C] text-lg font-bold uppercase tracking-wide">
                                I Have Paid ₹{amount || '0'}
                            </Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </View>
    );
}
