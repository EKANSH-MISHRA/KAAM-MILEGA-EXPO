import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

interface BookingDetails {
  worker: {
    name: string;
    service: string;
    rating: number;
  };
  date: string;
  time: string;
  address: string;
  paymentMethod: string;
}

interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
  description: string;
}

interface BookingConfirmationScreenProps {
  bookingDetails: BookingDetails;
  onPaymentMethodChange: (method: string) => void;
  onContinue: () => void;
}

export default function BookingConfirmationScreen({
  bookingDetails,
  onPaymentMethodChange,
  onContinue,
}: BookingConfirmationScreenProps) {
  const [selectedPayment, setSelectedPayment] = useState(bookingDetails.paymentMethod);
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);

  const paymentMethods: PaymentMethod[] = [
    { id: 'cash', name: 'Cash on Service', icon: '💵', description: 'Pay after service completion' },
    { id: 'upi', name: 'UPI', icon: '📱', description: 'GPay, PhonePe, Paytm' },
    { id: 'card', name: 'Credit/Debit Card', icon: '💳', description: 'Visa, Mastercard, RuPay' },
    { id: 'wallet', name: 'Wallet', icon: '👛', description: 'Pay from wallet balance' },
  ];

  const handlePaymentSelect = (methodId: string) => {
    setSelectedPayment(methodId);
    onPaymentMethodChange(methodId);
    setShowPaymentOptions(false);
  };

  return (
    <ScrollView className="flex-1 bg-[#0A0F1C] pb-24">
      <LinearGradient
        colors={['#10B981', '#059669']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="px-5 py-8 items-center"
      >
        <View className="w-20 h-20 bg-white rounded-full items-center justify-center mb-4">
          <Ionicons name="checkmark-circle" size={48} color="#10B981" />
        </View>
        <Text className="text-white text-2xl mb-2 font-bold">Booking Confirmed!</Text>
        <Text className="text-green-100 text-sm text-center">
          {bookingDetails.worker.name} has accepted your request. You'll receive a confirmation
          call shortly.
        </Text>
      </LinearGradient>

      <View className="px-4 py-6 space-y-4">
        <Animated.View entering={FadeIn} className="bg-[#141A2A] rounded-2xl p-6">
          <Text className="text-white text-lg mb-4 font-semibold">Service Details</Text>
          <View className="space-y-3">
            <View className="flex-row items-center gap-3">
              <View className="w-10 h-10 rounded-full bg-[#007BFF]/10 items-center justify-center">
                <Ionicons name="person" size={20} color="#007BFF" />
              </View>
              <View className="flex-1">
                <Text className="text-gray-400 text-sm">Service Provider</Text>
                <Text className="text-white font-semibold">{bookingDetails.worker.name}</Text>
              </View>
            </View>
            <View className="flex-row items-center gap-3">
              <View className="w-10 h-10 rounded-full bg-[#007BFF]/10 items-center justify-center">
                <Ionicons name="build" size={20} color="#007BFF" />
              </View>
              <View className="flex-1">
                <Text className="text-gray-400 text-sm">Service</Text>
                <Text className="text-white font-semibold">{bookingDetails.worker.service}</Text>
              </View>
            </View>
            <View className="flex-row items-center gap-3">
              <View className="w-10 h-10 rounded-full bg-[#007BFF]/10 items-center justify-center">
                <Ionicons name="calendar" size={20} color="#007BFF" />
              </View>
              <View className="flex-1">
                <Text className="text-gray-400 text-sm">Date & Time</Text>
                <Text className="text-white font-semibold">
                  {bookingDetails.date} at {bookingDetails.time}
                </Text>
              </View>
            </View>
            <View className="flex-row items-center gap-3">
              <View className="w-10 h-10 rounded-full bg-[#007BFF]/10 items-center justify-center">
                <Ionicons name="location" size={20} color="#007BFF" />
              </View>
              <View className="flex-1">
                <Text className="text-gray-400 text-sm">Address</Text>
                <Text className="text-white font-semibold">{bookingDetails.address}</Text>
              </View>
            </View>
          </View>
        </Animated.View>

        <Animated.View entering={FadeIn.delay(100)} className="bg-[#141A2A] rounded-2xl p-6">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-white text-lg font-semibold">Payment Method</Text>
            <TouchableOpacity onPress={() => setShowPaymentOptions(!showPaymentOptions)}>
              <Text className="text-[#007BFF] text-sm">Change</Text>
            </TouchableOpacity>
          </View>

          {!showPaymentOptions ? (
            <View className="flex-row items-center gap-3">
              <Text className="text-2xl">
                {paymentMethods.find((m) => m.id === selectedPayment)?.icon}
              </Text>
              <View className="flex-1">
                <Text className="text-white font-semibold">
                  {paymentMethods.find((m) => m.id === selectedPayment)?.name}
                </Text>
                <Text className="text-gray-400 text-sm">
                  {paymentMethods.find((m) => m.id === selectedPayment)?.description}
                </Text>
              </View>
            </View>
          ) : (
            <View className="space-y-3">
              {paymentMethods.map((method) => (
                <TouchableOpacity
                  key={method.id}
                  onPress={() => handlePaymentSelect(method.id)}
                  className={`flex-row items-center gap-3 p-3 rounded-xl ${
                    selectedPayment === method.id
                      ? 'bg-[#007BFF]/20 border-2 border-[#007BFF]'
                      : 'bg-[#0A0F1C]'
                  }`}
                >
                  <Text className="text-2xl">{method.icon}</Text>
                  <View className="flex-1">
                    <Text className="text-white font-semibold">{method.name}</Text>
                    <Text className="text-gray-400 text-sm">{method.description}</Text>
                  </View>
                  {selectedPayment === method.id && (
                    <Ionicons name="checkmark-circle" size={20} color="#007BFF" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          )}
        </Animated.View>

        <Animated.View entering={FadeIn.delay(200)} className="bg-[#141A2A] rounded-2xl p-6">
          <Text className="text-white text-lg mb-4 font-semibold">Estimated Cost</Text>
          <View className="space-y-2">
            <View className="flex-row justify-between">
              <Text className="text-gray-400">Service Charge</Text>
              <Text className="text-white">₹500</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-gray-400">Taxes</Text>
              <Text className="text-white">₹50</Text>
            </View>
            <View className="h-px bg-gray-700 my-2" />
            <View className="flex-row justify-between">
              <Text className="text-white text-lg font-semibold">Total</Text>
              <Text className="text-[#007BFF] text-lg font-bold">₹550</Text>
            </View>
          </View>
        </Animated.View>
      </View>

      <View className="px-4 py-4 bg-[#141A2A] border-t border-gray-700">
        <TouchableOpacity
          onPress={onContinue}
          className="w-full bg-[#007BFF] py-4 rounded-xl items-center"
        >
          <Text className="text-white font-semibold text-lg">Continue</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

