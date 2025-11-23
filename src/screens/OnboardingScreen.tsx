import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  useWindowDimensions,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import GradientBackground from '../components/GradientBackground';

interface OnboardingItem {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  color: string;
}

const onboardingData: OnboardingItem[] = [
  {
    icon: 'briefcase',
    title: 'Find Your Dream Job',
    description: 'Browse thousands of job listings from top companies. Apply instantly and track your applications.',
    color: '#007BFF',
  },
  {
    icon: 'build',
    title: 'Hire Instant Services',
    description: 'Need a plumber, electrician, or cleaner? Find verified service providers near you in seconds.',
    color: '#00D9FF',
  },
  {
    icon: 'people',
    title: 'Connect & Grow',
    description: "Whether you're seeking work or offering services, Kaam Milega connects you with opportunities.",
    color: '#00FFA3',
  },
];

interface OnboardingScreenProps {
  onComplete: () => void;
}

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentItem = onboardingData[currentIndex];
  const scrollRef = useRef<ScrollView>(null);
  const { width } = useWindowDimensions();
  const slideMaxWidth = Math.min(width - 32, 480);

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      scrollRef.current?.scrollTo({ x: nextIndex * width, animated: true });
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    const lastIndex = onboardingData.length - 1;
    scrollRef.current?.scrollTo({ x: lastIndex * width, animated: true });
    setCurrentIndex(lastIndex);
    onComplete();
  };

  return (
    <GradientBackground className="flex-1">
      <SafeAreaView style={styles.safeArea} className="flex-1">
        <View className="flex-row justify-end p-4">
        <TouchableOpacity onPress={handleSkip} className="px-4 py-2">
          <Text className="text-gray-400">Skip</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        ref={scrollRef}
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1 }}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / e.nativeEvent.layoutMeasurement.width);
          setCurrentIndex(index);
        }}
      >
        {onboardingData.map((item, index) => (
          <View key={index} className="flex-1 items-center justify-center" style={{ width }}>
            <Animated.View
              entering={FadeIn.duration(300)}
              exiting={FadeOut.duration(300)}
              className="items-center w-full"
              style={{ maxWidth: slideMaxWidth, alignSelf: 'center', paddingHorizontal: 16 }}
            >
              <View
                className="p-8 rounded-3xl mb-8"
                style={{ backgroundColor: '#141A2A' }}
              >
                <Ionicons name={item.icon} size={80} color={item.color} />
              </View>
              <Text className="text-white text-2xl mb-4 text-center font-bold">
                {item.title}
              </Text>
              <Text className="text-gray-400 leading-relaxed text-center max-w-sm">
                {item.description}
              </Text>
            </Animated.View>
          </View>
        ))}
      </ScrollView>

      <View className="flex-row justify-center gap-2 mb-8">
        {onboardingData.map((_, index) => (
          <View
            key={index}
            className={`h-2 rounded-full transition-all ${
              index === currentIndex ? 'w-8 bg-[#007BFF]' : 'w-2 bg-gray-600'
            }`}
          />
        ))}
      </View>

      <View className="px-6 pb-8">
        <TouchableOpacity
          onPress={handleNext}
          className="w-full bg-[#007BFF] py-4 rounded-2xl flex-row items-center justify-center gap-2"
        >
          <Text className="text-white font-semibold">
            {currentIndex < onboardingData.length - 1 ? 'Next' : 'Get Started'}
          </Text>
          <Ionicons name="arrow-forward" size={20} color="white" />
        </TouchableOpacity>
        </View>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    paddingBottom: 16,
  },
});

