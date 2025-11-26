import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import Animated, { FadeIn } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

interface PANVerificationScreenProps {
  userName: string;
  onSubmit: (data: { panNumber: string; panImage: string }) => void;
  onBack: () => void;
}

export default function PANVerificationScreen({
  userName,
  onSubmit,
  onBack,
}: PANVerificationScreenProps) {
  const [panNumber, setPanNumber] = useState('');
  const [panImage, setPanImage] = useState<string | null>(null);
  const [isValidPan, setIsValidPan] = useState(false);

  const validatePAN = (pan: string) => {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    return panRegex.test(pan.toUpperCase());
  };

  const handlePANChange = (text: string) => {
    const upperText = text.toUpperCase();
    setPanNumber(upperText);
    setIsValidPan(validatePAN(upperText));
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please grant camera roll permissions to upload PAN card');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setPanImage(result.assets[0].uri);
    }
  };

  const handleSubmit = () => {
    if (isValidPan && panImage) {
      onSubmit({ panNumber, panImage });
    }
  };

  return (
    <View className="flex-1 bg-[#0A0F1C]">
      <LinearGradient
        colors={['#141A2A', '#0A0F1C']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        className="px-4 py-6"
      >
        <Animated.View entering={FadeIn}>
          <View className="flex-row items-center gap-3 mb-4">
            <TouchableOpacity onPress={onBack} className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center">
              <Ionicons name="arrow-back" size={24} color="white" />
            </TouchableOpacity>
          </View>
          <Text className="text-white text-2xl mb-2 font-bold">Verify Your Identity</Text>
          <Text className="text-gray-400">
            Hello {userName}, please complete PAN verification
          </Text>
        </Animated.View>
      </LinearGradient>

      <ScrollView className="flex-1 px-4 py-4">
        <Animated.View
          entering={FadeIn}
          className="bg-[#141A2A] rounded-2xl p-6 mb-4"
        >
          <View className="flex-row items-start gap-3 mb-4">
            <View className="w-10 h-10 rounded-full bg-[#007BFF]/10 items-center justify-center">
              <Ionicons name="information-circle" size={20} color="#007BFF" />
            </View>
            <View className="flex-1">
              <Text className="text-white mb-2 font-semibold">Why PAN Verification?</Text>
              <Text className="text-gray-400 text-sm leading-relaxed">
                PAN verification helps us ensure platform security and prevent fraud. Your details
                will be verified by our admin team within 24-48 hours.
              </Text>
            </View>
          </View>
        </Animated.View>

        <Animated.View
          entering={FadeIn.delay(100)}
          className="bg-[#141A2A] rounded-2xl p-6 mb-4"
        >
          <Text className="text-white mb-3 font-semibold">PAN Card Number</Text>
          <TextInput
            value={panNumber}
            onChangeText={handlePANChange}
            maxLength={10}
            placeholder="ABCDE1234F"
            placeholderTextColor="#6B7280"
            className="w-full bg-[#0A0F1C] text-white px-4 py-3 rounded-xl border-2 border-transparent"
            style={{ borderColor: isValidPan && panNumber ? '#007BFF' : 'transparent' }}
            autoCapitalize="characters"
          />
          {panNumber && (
            <View className="flex-row items-center gap-2 mt-3">
              {isValidPan ? (
                <>
                  <Ionicons name="checkmark-circle" size={16} color="#10B981" />
                  <Text className="text-green-400 text-sm">Valid PAN format</Text>
                </>
              ) : (
                <>
                  <Ionicons name="close-circle" size={16} color="#EF4444" />
                  <Text className="text-red-400 text-sm">Invalid PAN format</Text>
                </>
              )}
            </View>
          )}
        </Animated.View>

        <Animated.View
          entering={FadeIn.delay(200)}
          className="bg-[#141A2A] rounded-2xl p-6 mb-4"
        >
          <Text className="text-white mb-3 font-semibold">Upload PAN Card Image</Text>
          {panImage ? (
            <View>
              <View className="w-full h-48 rounded-xl mb-3 bg-[#0A0F1C] items-center justify-center">
                <Text className="text-gray-400">Image Selected</Text>
              </View>
              <TouchableOpacity
                onPress={() => setPanImage(null)}
                className="absolute top-3 right-3 w-8 h-8 bg-red-500 rounded-full items-center justify-center"
              >
                <Text className="text-white text-lg">×</Text>
              </TouchableOpacity>
              <View className="flex-row items-center gap-2 mt-3">
                <Ionicons name="checkmark-circle" size={16} color="#10B981" />
                <Text className="text-green-400 text-sm">Image uploaded successfully</Text>
              </View>
            </View>
          ) : (
            <TouchableOpacity
              onPress={pickImage}
              className="border-2 border-dashed border-gray-600 rounded-xl p-8 items-center justify-center"
            >
              <View className="w-16 h-16 rounded-full bg-[#007BFF]/10 items-center justify-center mb-4">
                <Ionicons name="cloud-upload" size={32} color="#007BFF" />
              </View>
              <Text className="text-white mb-1 font-semibold">Tap to upload</Text>
              <Text className="text-gray-400 text-sm">JPG, PNG or PDF (Max 5MB)</Text>
            </TouchableOpacity>
          )}
        </Animated.View>

        <Animated.View
          entering={FadeIn.delay(300)}
          className="bg-[#007BFF]/10 border border-[#007BFF]/30 rounded-2xl p-4"
        >
          <Text className="text-[#007BFF] text-sm leading-relaxed">
            <Text className="font-bold">Note:</Text> Ensure your PAN card image is clear and all
            details are visible. After submission, our admin team will review and approve your
            account within 24-48 hours.
          </Text>
        </Animated.View>
      </ScrollView>

      <View className="px-4 py-4 bg-[#141A2A]">
        <Animated.View entering={FadeIn.delay(400)}>
          <TouchableOpacity
            onPress={handleSubmit}
            disabled={!isValidPan || !panImage}
            className={`w-full py-4 rounded-xl font-semibold items-center justify-center ${isValidPan && panImage ? 'bg-[#007BFF]' : 'bg-gray-600'
              }`}
          >
            <Text className={isValidPan && panImage ? 'text-white' : 'text-gray-400'}>
              Submit for Verification
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
}

