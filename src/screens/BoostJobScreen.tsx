import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import Toast from 'react-native-toast-message';

interface BoostJobScreenProps {
    onBack: () => void;
    onPaymentComplete: () => void;
    jobData?: {
        title: string;
        company: string;
        location: string;
        salary: string;
    };
}

export default function BoostJobScreen({ onBack, onPaymentComplete, jobData }: BoostJobScreenProps) {
    const [isProcessing, setIsProcessing] = useState(false);

    const handlePayment = () => {
        setIsProcessing(true);
        // Simulate Razorpay payment delay
        setTimeout(() => {
            setIsProcessing(false);
            Alert.alert(
                'Payment Successful',
                'Your job post has been boosted successfully! It will now appear at the top of search results.',
                [
                    {
                        text: 'OK',
                        onPress: () => {
                            onPaymentComplete();
                        }
                    }
                ]
            );
        }, 2000);
    };

    return (
        <View className="flex-1 bg-[#0A0F1C]">
            <View className="bg-[#141A2A] px-4 py-4 flex-row items-center justify-between">
                <TouchableOpacity onPress={onBack} className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center">
                    <Ionicons name="arrow-back" size={24} color="white" />
                </TouchableOpacity>
                <Text className="text-white text-lg font-semibold">Boost Job Post</Text>
                <View className="w-10" />
            </View>

            <ScrollView className="flex-1 px-4 py-6" showsVerticalScrollIndicator={false}>
                <Animated.View entering={FadeIn} className="space-y-6">
                    {/* Job Summary Card */}
                    <View className="bg-[#141A2A] p-4 rounded-2xl border border-gray-800">
                        <Text className="text-gray-400 text-sm mb-2">Boosting Job Post</Text>
                        <Text className="text-white text-xl font-bold mb-1">{jobData?.title || 'Senior React Developer'}</Text>
                        <Text className="text-gray-400 text-sm mb-3">{jobData?.company || 'Tech Solutions Inc'} • {jobData?.location || 'Mumbai'}</Text>
                        <View className="flex-row items-center gap-2">
                            <View className="bg-[#00FFA3]/10 px-3 py-1 rounded-lg">
                                <Text className="text-[#00FFA3] text-xs font-bold">3x More Views</Text>
                            </View>
                            <View className="bg-[#00D9FF]/10 px-3 py-1 rounded-lg">
                                <Text className="text-[#00D9FF] text-xs font-bold">Top Search Result</Text>
                            </View>
                        </View>
                    </View>

                    {/* Price Section */}
                    <View className="items-center py-4">
                        <Text className="text-gray-400 text-base mb-1">Total Amount to Pay</Text>
                        <Text className="text-white text-4xl font-bold">₹100</Text>
                        <Text className="text-[#00FFA3] text-sm mt-2">Includes GST & Taxes</Text>
                    </View>

                    {/* Payment Methods */}
                    <View className="bg-[#141A2A] rounded-2xl overflow-hidden">
                        <View className="p-4 border-b border-gray-800">
                            <Text className="text-white font-semibold text-lg">Select Payment Method</Text>
                        </View>

                        {/* UPI / QR Code */}
                        <View className="p-6 items-center border-b border-gray-800">
                            <Text className="text-gray-300 mb-4">Scan QR to Pay via UPI</Text>
                            <View className="w-48 h-48 bg-white rounded-xl items-center justify-center mb-4">
                                {/* Placeholder for QR Code */}
                                <Ionicons name="qr-code-outline" size={100} color="black" />
                            </View>
                            <Text className="text-gray-500 text-xs text-center">Scan with GPay, PhonePe, Paytm or any UPI app</Text>
                        </View>

                        {/* Razorpay Button */}
                        <TouchableOpacity
                            onPress={handlePayment}
                            disabled={isProcessing}
                            className="p-4 flex-row items-center justify-between active:bg-gray-800"
                        >
                            <View className="flex-row items-center gap-3">
                                <View className="w-10 h-10 bg-blue-900/30 rounded-full items-center justify-center">
                                    <Ionicons name="card-outline" size={24} color="#3B82F6" />
                                </View>
                                <View>
                                    <Text className="text-white font-semibold">Pay with Razorpay</Text>
                                    <Text className="text-gray-400 text-xs">Credit/Debit Card, Netbanking</Text>
                                </View>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color="#6B7280" />
                        </TouchableOpacity>
                    </View>

                    {/* Security Note */}
                    <View className="flex-row items-center justify-center gap-2 mt-4">
                        <Ionicons name="shield-checkmark" size={16} color="#6B7280" />
                        <Text className="text-gray-500 text-xs">100% Secure Payment via Razorpay</Text>
                    </View>
                </Animated.View>
            </ScrollView>

            {/* Bottom Action Button */}
            <View className="p-4 bg-[#141A2A] border-t border-gray-800">
                <TouchableOpacity
                    onPress={handlePayment}
                    disabled={isProcessing}
                    className="w-full bg-[#007BFF] py-4 rounded-xl items-center flex-row justify-center gap-2"
                >
                    {isProcessing ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <>
                            <Text className="text-white font-bold text-lg">Pay ₹100</Text>
                            <Ionicons name="arrow-forward" size={20} color="white" />
                        </>
                    )}
                </TouchableOpacity>
            </View>
        </View>
    );
}
