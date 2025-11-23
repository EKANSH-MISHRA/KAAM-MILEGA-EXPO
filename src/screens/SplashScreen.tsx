import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withRepeat, withSequence } from 'react-native-reanimated';
import GradientBackground from '../components/GradientBackground';

export default function SplashScreen() {
  const scale = useSharedValue(0.5);
  const opacity = useSharedValue(0);
  const shadowOpacity = useSharedValue(0.3);

  React.useEffect(() => {
    scale.value = withTiming(1, { duration: 600 });
    opacity.value = withTiming(1, { duration: 600 });
    shadowOpacity.value = withRepeat(
      withSequence(
        withTiming(0.6, { duration: 2000 }),
        withTiming(0.3, { duration: 2000 })
      ),
      -1
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const shadowStyle = useAnimatedStyle(() => ({
    shadowOpacity: shadowOpacity.value,
    shadowRadius: 20,
    shadowColor: '#007BFF',
    elevation: 10,
  }));

  return (
    <GradientBackground className="flex-1 items-center justify-center">
      <Animated.View
        style={[
          animatedStyle,
          shadowStyle,
          {
            padding: 24,
            borderRadius: 24,
            backgroundColor: '#007BFF',
            marginBottom: 24,
          },
        ]}
      >
        <Ionicons name="briefcase" size={64} color="white" />
      </Animated.View>
      <Animated.View style={animatedStyle}>
        <Text className="text-white text-3xl tracking-wide font-bold">Kaam Milega</Text>
      </Animated.View>
      <Animated.View style={animatedStyle}>
        <Text className="text-gray-400 mt-2">Your Work, Our Priority</Text>
      </Animated.View>
    </GradientBackground>
  );
}

