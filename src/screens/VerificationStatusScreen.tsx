import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withRepeat, withSequence, FadeIn } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

interface VerificationStatusScreenProps {
  userName: string;
  onVerificationComplete: (success: boolean) => void;
}

export default function VerificationStatusScreen({
  userName,
  onVerificationComplete,
}: VerificationStatusScreenProps) {
  const [status, setStatus] = useState<'verifying' | 'success' | 'rejected'>('verifying');
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    'Validating PAN format...',
    'Checking document authenticity...',
    'Verifying with government database...',
    'Admin verification in progress...',
    'Finalizing account activation...',
  ];

  const rotate1 = useSharedValue(0);
  const rotate2 = useSharedValue(0);
  const scale = useSharedValue(0.5);

  useEffect(() => {
    rotate1.value = withRepeat(withTiming(360, { duration: 2000 }), -1);
    rotate2.value = withRepeat(withTiming(-360, { duration: 3000 }), -1);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= steps.length - 1) {
          clearInterval(stepInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 1000);

    const timeout = setTimeout(() => {
      const success = Math.random() > 0.05;
      setStatus(success ? 'success' : 'rejected');
      setTimeout(() => {
        onVerificationComplete(success);
      }, 2000);
    }, 5000);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepInterval);
      clearTimeout(timeout);
    };
  }, []);

  const animatedRotate1 = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotate1.value}deg` }],
  }));

  const animatedRotate2 = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${rotate2.value}deg` }],
    };
  });

  const animatedScale = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  useEffect(() => {
    if (status === 'success' || status === 'rejected') {
      scale.value = withTiming(1, { duration: 600 });
    }
  }, [status]);

  if (status === 'verifying') {
    return (
      <View className="flex-1 bg-[#0A0F1C] items-center justify-center px-4">
        <Animated.View entering={FadeIn} className="w-full max-w-sm">
          <View className="relative mb-8 items-center">
            <View className="w-32 h-32 relative items-center justify-center">
              <Animated.View
                style={[
                  animatedRotate1,
                  {
                    position: 'absolute',
                    width: 128,
                    height: 128,
                    borderRadius: 64,
                    borderWidth: 4,
                    borderColor: 'rgba(0, 123, 255, 0.3)',
                    borderTopColor: '#007BFF',
                  },
                ]}
              />
              <Animated.View
                style={[
                  animatedRotate2,
                  {
                    position: 'absolute',
                    width: 96,
                    height: 96,
                    borderRadius: 48,
                    borderWidth: 4,
                    borderColor: 'rgba(0, 217, 255, 0.3)',
                    borderTopColor: '#00D9FF',
                  },
                ]}
              />
              <View className="absolute inset-0 items-center justify-center">
                <LinearGradient
                  colors={['#007BFF', '#00D9FF']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  className="w-16 h-16 rounded-full items-center justify-center"
                >
                  <Ionicons name="shield-checkmark" size={32} color="white" />
                </LinearGradient>
              </View>
            </View>
          </View>

          <Text className="text-white text-2xl text-center mb-2 font-bold">Admin Verification</Text>
          <Text className="text-gray-400 text-center mb-8">
            Verifying your details with AI-powered system
          </Text>

          <View className="bg-[#141A2A] rounded-full h-3 mb-4 overflow-hidden">
            <Animated.View
              style={[
                {
                  height: '100%',
                  width: `${progress}%`,
                },
                {
                  backgroundColor: '#007BFF',
                },
              ]}
            />
          </View>

          <Text className="text-[#007BFF] text-center text-sm mb-8">{progress}% Complete</Text>

          <View className="space-y-3">
            {steps.map((step, index) => (
              <Animated.View
                key={index}
                entering={FadeIn.delay(index * 100)}
                className="flex-row items-center gap-3"
              >
                {index < currentStep ? (
                  <Ionicons name="checkmark-circle" size={20} color="#10B981" />
                ) : index === currentStep ? (
                  <Animated.View style={animatedRotate1}>
                    <Ionicons name="sync" size={20} color="#007BFF" />
                  </Animated.View>
                ) : (
                  <View className="w-5 h-5 rounded-full border-2 border-gray-600" />
                )}
                <Text
                  className={`text-sm ${index <= currentStep ? 'text-white' : 'text-gray-600'}`}
                >
                  {step}
                </Text>
              </Animated.View>
            ))}
          </View>

          <Animated.View
            entering={FadeIn.delay(1000)}
            className="mt-8 bg-[#007BFF]/10 border border-[#007BFF]/30 rounded-xl p-4"
          >
            <View className="flex-row items-start gap-2">
              <Ionicons name="flash" size={16} color="#007BFF" />
              <Text className="text-[#007BFF] text-xs">
                Our AI system is verifying your documents instantly. This usually takes a few
                seconds.
              </Text>
            </View>
          </Animated.View>
        </Animated.View>
      </View>
    );
  }

  if (status === 'success') {
    return (
      <View className="flex-1 bg-[#0A0F1C] items-center justify-center px-4">
        <Animated.View style={animatedScale} className="items-center">
          <Animated.View
            entering={FadeIn}
            style={[
              {
                width: 128,
                height: 128,
                borderRadius: 64,
                backgroundColor: 'rgba(16, 185, 129, 0.2)',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 24,
              },
            ]}
          >
            <Ionicons name="checkmark-circle" size={64} color="#10B981" />
          </Animated.View>
          <Text className="text-white text-3xl mb-3 font-bold">Account Activated!</Text>
          <Text className="text-gray-400 mb-4 text-center">
            Welcome {userName}, your account has been verified successfully
          </Text>
          <View className="bg-green-500/20 border border-green-500/30 px-4 py-2 rounded-full flex-row items-center gap-2">
            <Ionicons name="checkmark-circle" size={16} color="#10B981" />
            <Text className="text-green-500 text-sm">Verification Complete</Text>
          </View>
          <Text className="text-gray-500 text-sm mt-6">Redirecting to dashboard...</Text>
        </Animated.View>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#0A0F1C] items-center justify-center px-4">
      <Animated.View style={animatedScale} className="items-center">
        <Animated.View
          entering={FadeIn}
          style={[
            {
              width: 128,
              height: 128,
              borderRadius: 64,
              backgroundColor: 'rgba(239, 68, 68, 0.2)',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 24,
            },
          ]}
        >
          <Ionicons name="close-circle" size={64} color="#EF4444" />
        </Animated.View>
        <Text className="text-white text-3xl mb-3 font-bold">Verification Failed</Text>
        <Text className="text-gray-400 mb-4 text-center">
          We couldn't verify your PAN details
        </Text>
        <View className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-6 max-w-sm">
          <Text className="text-red-400 text-sm mb-2 font-semibold">Possible reasons:</Text>
          <View className="space-y-1">
            <Text className="text-red-400 text-xs">• Invalid PAN number format</Text>
            <Text className="text-red-400 text-xs">• Document image unclear or incomplete</Text>
            <Text className="text-red-400 text-xs">• Details don't match government records</Text>
          </View>
        </View>
        <Text className="text-gray-500 text-sm">Please try again with correct details...</Text>
      </Animated.View>
    </View>
  );
}

