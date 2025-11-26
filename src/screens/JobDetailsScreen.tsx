import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Share } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import Toast from 'react-native-toast-message';
import { useAuth } from '../context/AuthContext';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  description: string;
  requirements: string[];
  postedDate: string;
}

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  suggestedQuestions?: string[];
}

const FAQ_RESPONSES: { [key: string]: string } = {
  salary: 'The salary range for this position is mentioned in the job details. It may vary based on your experience and interview performance. Additional benefits like health insurance, bonuses, and stock options may also be included.',
  experience: 'The required experience level can be found in the requirements section. We value both years of experience and quality of work. Fresh graduates with strong portfolios are also encouraged to apply for entry-level positions.',
  'work from home': 'Work arrangements depend on the company policy. Many companies now offer hybrid models combining remote and office work. You can discuss specific work arrangements during the interview process.',
  joining: 'Typical joining time ranges from 2 weeks to 2 months after the offer, depending on your notice period. Immediate joiners are often preferred but companies understand notice period requirements.',
  benefits: 'Standard benefits usually include health insurance, paid time off, provident fund, and performance bonuses. Premium companies may offer additional perks like gym memberships, meal allowances, and learning budgets.',
  interview: 'The interview process typically includes 2-4 rounds: initial screening, technical assessment, cultural fit interview, and HR discussion. Prepare your portfolio, brush up on required skills, and research the company.',
  growth: 'Career growth opportunities vary by company. Look for organizations with clear growth paths, mentorship programs, and skill development initiatives. Discuss growth expectations during your interview.',
  team: 'Team size and structure depend on the company and role. You will typically work with cross-functional teams. Ask about team composition and reporting structure during the interview.',
  location: 'The job location is mentioned in the details. Consider commute time, relocation options, and remote work possibilities. Some companies offer relocation assistance for outstation candidates.',
  apply: 'To apply, click the "Apply Now" button below. Ensure your resume is updated and highlights relevant experience. A well-crafted cover letter can significantly improve your chances.',
};

const SUGGESTED_QUESTIONS = [
  'What is the salary range?',
  'What about work from home?',
  'How is the interview process?',
  'What are the benefits?',
  'When can I join?',
  'What are growth opportunities?',
];

interface JobDetailsScreenProps {
  job: Job;
  userRole: string;
  onBack: () => void;
}

export default function JobDetailsScreen({ job, userRole, onBack }: JobDetailsScreenProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm here to help you with any questions about this job. Feel free to ask me anything!",
      isBot: true,
      suggestedQuestions: SUGGESTED_QUESTIONS,
    },
  ]);
  const [inputText, setInputText] = useState('');

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    Toast.show({
      type: 'success',
      text1: isBookmarked ? 'Removed from bookmarks' : 'Added to bookmarks',
    });
  };

  const handleShare = async () => {
    const text = `${job.title} at ${job.company}\nLocation: ${job.location}\nSalary: ${job.salary}`;
    try {
      // Share text content using React Native Share API
      await Share.share({ message: text });
    } catch (error) {
      // Fallback: copy to clipboard if sharing fails
      Clipboard.setStringAsync(text);
      Toast.show({
        type: 'success',
        text1: 'Job details copied to clipboard!',
      });
    }
  };

  const { applyForJob } = useAuth();

  const handleApply = async () => {
    await applyForJob(job.id);
    Toast.show({
      type: 'success',
      text1: 'Application submitted successfully!',
      text2: 'The company will review your profile.',
    });
  };

  const getBotResponse = (question: string): string => {
    const lowerQuestion = question.toLowerCase();
    for (const [key, value] of Object.entries(FAQ_RESPONSES)) {
      if (lowerQuestion.includes(key)) {
        return value;
      }
    }
    return "That's a great question! I recommend discussing this directly with the hiring team during your interview. You can apply now to start the conversation with them.";
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText.trim(),
      isBot: false,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputText('');

    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(inputText),
        isBot: true,
        suggestedQuestions: SUGGESTED_QUESTIONS.filter((q) => q !== inputText),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 800);
  };

  const handleSuggestedQuestion = (question: string) => {
    setInputText(question);
    handleSendMessage();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-[#0A0F1C]"
    >
      <View className="bg-[#141A2A] px-4 py-4 flex-row items-center justify-between">
        <TouchableOpacity
          onPress={onBack}
          className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center"
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <View className="flex-row items-center gap-2">
          <TouchableOpacity
            onPress={handleBookmark}
            className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center"
          >
            <Ionicons
              name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
              size={20}
              color={isBookmarked ? '#007BFF' : 'white'}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleShare}
            className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center"
          >
            <Ionicons name="share-outline" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeIn}>
          <View className="bg-[#141A2A] rounded-2xl p-6 mb-4">
            <View className="flex-row items-start justify-between mb-4">
              <View className="flex-1">
                <Text className="text-white text-2xl mb-2 font-bold">{job.title}</Text>
                <Text className="text-gray-400 text-lg">{job.company}</Text>
              </View>
              <View className="bg-[#007BFF]/10 px-3 py-1 rounded-full">
                <Text className="text-[#007BFF] text-sm">{job.type}</Text>
              </View>
            </View>

            <View className="space-y-3">
              <View className="flex-row items-center gap-2">
                <Ionicons name="location" size={16} color="#6B7280" />
                <Text className="text-gray-400">{job.location}</Text>
              </View>
              <View className="flex-row items-center gap-2">
                <Ionicons name="cash" size={16} color="#6B7280" />
                <Text className="text-gray-400">{job.salary}</Text>
              </View>
              <View className="flex-row items-center gap-2">
                <Ionicons name="time" size={16} color="#6B7280" />
                <Text className="text-gray-400">Posted {job.postedDate}</Text>
              </View>
            </View>
          </View>

          <View className="bg-[#141A2A] rounded-2xl p-6 mb-4">
            <Text className="text-white text-lg mb-3 font-semibold">Description</Text>
            <Text className="text-gray-400 leading-relaxed">{job.description}</Text>
          </View>

          <View className="bg-[#141A2A] rounded-2xl p-6 mb-4">
            <Text className="text-white text-lg mb-3 font-semibold">Requirements</Text>
            <View className="flex-row flex-wrap gap-2">
              {job.requirements.map((req, index) => (
                <View
                  key={index}
                  className="bg-[#007BFF]/10 px-3 py-1 rounded-full border border-[#007BFF]/20"
                >
                  <Text className="text-[#007BFF] text-sm">{req}</Text>
                </View>
              ))}
            </View>
          </View>

          <TouchableOpacity
            onPress={() => setShowChat(!showChat)}
            className="bg-[#141A2A] rounded-2xl p-4 mb-4 flex-row items-center justify-between"
          >
            <View className="flex-row items-center gap-3">
              <View className="w-10 h-10 rounded-full bg-[#007BFF]/10 items-center justify-center">
                <Ionicons name="chatbubble-ellipses" size={20} color="#007BFF" />
              </View>
              <Text className="text-white font-semibold">Ask AI Assistant</Text>
            </View>
            <Ionicons
              name={showChat ? 'chevron-up' : 'chevron-down'}
              size={20}
              color="#6B7280"
            />
          </TouchableOpacity>

          {showChat && (
            <Animated.View entering={FadeIn} className="bg-[#141A2A] rounded-2xl p-4 mb-4">
              <ScrollView className="max-h-64 mb-4" showsVerticalScrollIndicator={false}>
                {messages.map((message) => (
                  <View
                    key={message.id}
                    className={`mb-4 ${message.isBot ? 'items-start' : 'items-end'}`}
                  >
                    <View
                      className={`max-w-[75%] rounded-2xl p-3 ${message.isBot ? 'bg-[#0A0F1C]' : 'bg-[#007BFF]'
                        }`}
                    >
                      <Text
                        className={message.isBot ? 'text-white' : 'text-white'}
                        style={{ fontSize: 14 }}
                      >
                        {message.text}
                      </Text>
                    </View>
                    {message.suggestedQuestions && message.suggestedQuestions.length > 0 && (
                      <View className="mt-2 flex-row flex-wrap gap-2">
                        {message.suggestedQuestions.slice(0, 3).map((question, idx) => (
                          <TouchableOpacity
                            key={idx}
                            onPress={() => handleSuggestedQuestion(question)}
                            className="bg-[#007BFF]/10 border border-[#007BFF]/30 px-3 py-1 rounded-full"
                          >
                            <Text className="text-[#007BFF] text-xs">{question}</Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    )}
                  </View>
                ))}
              </ScrollView>
              <View className="flex-row items-center gap-2">
                <TextInput
                  value={inputText}
                  onChangeText={setInputText}
                  placeholder="Ask a question..."
                  placeholderTextColor="#6B7280"
                  className="flex-1 bg-[#0A0F1C] text-white px-4 py-3 rounded-xl"
                  onSubmitEditing={handleSendMessage}
                />
                <TouchableOpacity
                  onPress={handleSendMessage}
                  className="w-10 h-10 bg-[#007BFF] rounded-xl items-center justify-center"
                >
                  <Ionicons name="send" size={20} color="white" />
                </TouchableOpacity>
              </View>
            </Animated.View>
          )}
        </Animated.View>
      </ScrollView>

      {userRole === 'job-seeker' && (
        <View className="px-4 py-4 bg-[#141A2A] border-t border-gray-700">
          <TouchableOpacity
            onPress={handleApply}
            className="w-full bg-[#007BFF] py-4 rounded-xl items-center"
          >
            <Text className="text-white font-semibold text-lg">Apply Now</Text>
          </TouchableOpacity>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

