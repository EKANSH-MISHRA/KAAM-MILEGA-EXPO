import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, FlatList, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

interface HelpScreenProps {
    onBack: () => void;
}

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'bot';
}

const faqs = [
    {
        question: 'How do I apply for a job?',
        answer: 'Go to the Dashboard, browse jobs, and click on the "Apply" button.',
    },
    {
        question: 'How do I verify my profile?',
        answer: 'Go to Profile > Edit Profile and upload your PAN card for verification.',
    },
    {
        question: 'Is there a fee for applying?',
        answer: 'No, applying for jobs is completely free for job seekers.',
    },
];

export default function HelpScreen({ onBack }: HelpScreenProps) {
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', text: 'Hello! How can I help you today?', sender: 'bot' },
    ]);
    const [inputText, setInputText] = useState('');
    const flatListRef = useRef<FlatList>(null);

    const handleSend = () => {
        if (!inputText.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            text: inputText,
            sender: 'user',
        };

        setMessages((prev) => [...prev, userMessage]);
        setInputText('');

        // Simulate bot response
        setTimeout(() => {
            let botResponseText = "I'm sorry, I didn't understand that. Can you please rephrase?";
            const lowerInput = inputText.toLowerCase();

            if (lowerInput.includes('job') || lowerInput.includes('apply')) {
                botResponseText = "You can apply for jobs from the Dashboard. Just click the 'Apply' button on any job card.";
            } else if (lowerInput.includes('profile') || lowerInput.includes('verify')) {
                botResponseText = "To verify your profile, please upload your PAN card in the Edit Profile section.";
            } else if (lowerInput.includes('wallet') || lowerInput.includes('money')) {
                botResponseText = "You can check your wallet balance and transaction history in the Wallet section.";
            } else if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
                botResponseText = "Hello! I am your personal assistant. Ask me anything about the app.";
            }

            const botMessage: Message = {
                id: (Date.now() + 1).toString(),
                text: botResponseText,
                sender: 'bot',
            };
            setMessages((prev) => [...prev, botMessage]);
            flatListRef.current?.scrollToEnd({ animated: true });
        }, 1000);
    };

    const renderMessage = ({ item }: { item: Message }) => (
        <View className={`flex-row mb-4 ${item.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            {item.sender === 'bot' && (
                <View className="w-8 h-8 rounded-full bg-[#007BFF] items-center justify-center mr-2">
                    <Ionicons name="chatbubble-ellipses" size={16} color="white" />
                </View>
            )}
            <View
                className={`px-4 py-3 rounded-2xl max-w-[80%] ${item.sender === 'user' ? 'bg-[#007BFF] rounded-tr-none' : 'bg-[#141A2A] rounded-tl-none'
                    }`}
            >
                <Text className="text-white">{item.text}</Text>
            </View>
        </View>
    );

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
                    <Text className="text-white text-xl font-semibold">Help & Support</Text>
                </View>

                <View className="flex-1">
                    <View className="p-4 border-b border-gray-800">
                        <Text className="text-white font-semibold mb-3">Frequently Asked Questions</Text>
                        <View className="gap-3">
                            {faqs.map((faq, index) => (
                                <View key={index} className="bg-[#141A2A] p-3 rounded-xl">
                                    <Text className="text-[#007BFF] font-medium mb-1">{faq.question}</Text>
                                    <Text className="text-gray-400 text-sm">{faq.answer}</Text>
                                </View>
                            ))}
                        </View>
                    </View>

                    <FlatList
                        ref={flatListRef}
                        data={messages}
                        renderItem={renderMessage}
                        keyExtractor={(item) => item.id}
                        contentContainerStyle={{ padding: 16 }}
                        className="flex-1"
                    />

                    <KeyboardAvoidingView
                        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                        keyboardVerticalOffset={100}
                    >
                        <View className="p-4 border-t border-gray-800 bg-[#0A0F1C]">
                            <View className="flex-row items-center gap-2 bg-[#141A2A] rounded-full px-4 py-2">
                                <TextInput
                                    placeholder="Type your message..."
                                    placeholderTextColor="#6B7280"
                                    value={inputText}
                                    onChangeText={setInputText}
                                    className="flex-1 text-white h-10"
                                    onSubmitEditing={handleSend}
                                />
                                <TouchableOpacity
                                    onPress={handleSend}
                                    className="w-8 h-8 rounded-full bg-[#007BFF] items-center justify-center"
                                >
                                    <Ionicons name="send" size={16} color="white" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </KeyboardAvoidingView>
                </View>
            </SafeAreaView>
        </View>
    );
}
