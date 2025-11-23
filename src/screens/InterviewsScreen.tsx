import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, Linking, Modal, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import Toast from 'react-native-toast-message';

interface InterviewsScreenProps {
    onBack: () => void;
    onNavigate: (screen: string) => void;
}

export default function InterviewsScreen({ onBack, onNavigate }: InterviewsScreenProps) {
    const [interviews, setInterviews] = useState([
        { id: '1', candidateName: 'Rahul Sharma', position: 'Frontend Developer', date: 'Today', time: '2:00 PM', type: 'Technical', status: 'Scheduled' },
        { id: '2', candidateName: 'Priya Patel', position: 'UI/UX Designer', date: 'Tomorrow', time: '11:00 AM', type: 'Portfolio Review', status: 'Scheduled' },
        { id: '3', candidateName: 'Amit Kumar', position: 'Backend Developer', date: 'Tomorrow', time: '4:00 PM', type: 'HR Round', status: 'Scheduled' },
        { id: '4', candidateName: 'Sneha Reddy', position: 'Frontend Developer', date: 'Dec 25', time: '10:00 AM', type: 'Technical', status: 'Scheduled' },
        { id: '5', candidateName: 'Vikram Singh', position: 'DevOps Engineer', date: 'Dec 26', time: '2:30 PM', type: 'Technical', status: 'Scheduled' },
        { id: '6', candidateName: 'Anjali Mehta', position: 'Data Analyst', date: 'Dec 24', time: '11:30 AM', type: 'Case Study', status: 'Scheduled' },
        { id: '7', candidateName: 'Rohan Joshi', position: 'Mobile Developer', date: 'Dec 23', time: '10:30 AM', type: 'Technical', status: 'Scheduled' },
        { id: '8', candidateName: 'Divya Iyer', position: 'HR Manager', date: 'Dec 23', time: '1:00 PM', type: 'Final Round', status: 'Scheduled' },
        { id: '9', candidateName: 'Karan Verma', position: 'Backend Developer', date: 'Dec 20', time: '3:00 PM', type: 'Technical', status: 'Completed' },
        { id: '10', candidateName: 'Neha Gupta', position: 'Content Writer', date: 'Dec 19', time: '11:00 AM', type: 'Writing Test', status: 'Completed' },
    ]);

    const [modalVisible, setModalVisible] = useState(false);
    const [selectedInterviewId, setSelectedInterviewId] = useState<string | null>(null);
    const [newDate, setNewDate] = useState('');
    const [newTime, setNewTime] = useState('');

    const upcomingInterviews = interviews.filter(i => i.status === 'Scheduled');
    const completedInterviews = interviews.filter(i => i.status === 'Completed');

    const getInterviewTypeColor = (type: string) => {
        switch (type) {
            case 'Technical': return '#007BFF';
            case 'HR Round': return '#00D9FF';
            case 'Portfolio Review': return '#FFB800';
            case 'Case Study': return '#00FFA3';
            case 'Final Round': return '#FF6B00';
            case 'Writing Test': return '#9D4EDD';
            default: return '#6B7280';
        }
    };

    const handleJoinMeeting = (interviewId: string) => {
        // In a real app, this would be a dynamic link
        Linking.openURL('https://meet.google.com/abc-defg-hij').catch(err =>
            Alert.alert('Error', 'Could not open meeting link')
        );
    };

    const handleReschedule = (interviewId: string) => {
        setSelectedInterviewId(interviewId);
        setNewDate('');
        setNewTime('');
        setModalVisible(true);
    };

    const confirmReschedule = () => {
        if (!newDate || !newTime) {
            Alert.alert('Error', 'Please enter both date and time');
            return;
        }

        setInterviews(interviews.map(interview =>
            interview.id === selectedInterviewId
                ? { ...interview, date: newDate, time: newTime }
                : interview
        ));

        setModalVisible(false);
        Toast.show({
            type: 'success',
            text1: 'Rescheduled',
            text2: 'Interview has been rescheduled successfully.',
        });
    };

    return (
        <View className="flex-1 bg-[#0A0F1C]">
            <View className="bg-[#141A2A] px-4 py-4 flex-row items-center justify-between">
                <TouchableOpacity onPress={onBack} className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center">
                    <Ionicons name="arrow-back" size={24} color="white" />
                </TouchableOpacity>
                <Text className="text-white text-lg font-semibold">Interviews</Text>
                <View className="w-10" />
            </View>

            <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
                {/* Summary Cards */}
                <View className="flex-row gap-3 mb-4">
                    <Animated.View entering={FadeIn} className="flex-1 bg-[#141A2A] rounded-2xl p-4">
                        <Text className="text-gray-400 text-sm mb-1">Total</Text>
                        <Text className="text-white text-2xl font-bold">{interviews.length}</Text>
                    </Animated.View>
                    <Animated.View entering={FadeIn.delay(100)} className="flex-1 bg-[#141A2A] rounded-2xl p-4">
                        <Text className="text-gray-400 text-sm mb-1">Upcoming</Text>
                        <Text className="text-[#00FFA3] text-2xl font-bold">{upcomingInterviews.length}</Text>
                    </Animated.View>
                    <Animated.View entering={FadeIn.delay(200)} className="flex-1 bg-[#141A2A] rounded-2xl p-4">
                        <Text className="text-gray-400 text-sm mb-1">Completed</Text>
                        <Text className="text-gray-400 text-2xl font-bold">{completedInterviews.length}</Text>
                    </Animated.View>
                </View>

                {/* Upcoming Interviews */}
                <Animated.View entering={FadeIn.delay(300)} className="mb-4">
                    <Text className="text-white font-bold text-lg mb-3">Upcoming ({upcomingInterviews.length})</Text>
                    <View className="space-y-3">
                        {upcomingInterviews.map((interview, index) => (
                            <Animated.View key={interview.id} entering={FadeIn.delay(350 + index * 50)} className="bg-[#141A2A] rounded-2xl p-4">
                                <View className="flex-row items-start justify-between mb-3">
                                    <View className="flex-1">
                                        <Text className="text-white font-semibold text-base mb-1">{interview.candidateName}</Text>
                                        <Text className="text-gray-400 text-sm mb-2">{interview.position}</Text>
                                        <View className="flex-row items-center gap-2 mb-2">
                                            <View className="px-2 py-1 rounded-md" style={{ backgroundColor: `${getInterviewTypeColor(interview.type)}20` }}>
                                                <Text style={{ color: getInterviewTypeColor(interview.type) }} className="text-xs font-semibold">
                                                    {interview.type}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View className="items-end">
                                        <View className="bg-[#00FFA3]/10 px-3 py-1.5 rounded-lg mb-1">
                                            <Text className="text-[#00FFA3] text-xs font-semibold">{interview.status}</Text>
                                        </View>
                                    </View>
                                </View>
                                <View className="flex-row items-center justify-between">
                                    <View className="flex-row items-center gap-4">
                                        <View className="flex-row items-center gap-1">
                                            <Ionicons name="calendar-outline" size={16} color="#6B7280" />
                                            <Text className="text-gray-400 text-sm">{interview.date}</Text>
                                        </View>
                                        <View className="flex-row items-center gap-1">
                                            <Ionicons name="time-outline" size={16} color="#6B7280" />
                                            <Text className="text-gray-400 text-sm">{interview.time}</Text>
                                        </View>
                                    </View>
                                </View>
                                <View className="flex-row gap-2 mt-3">
                                    <TouchableOpacity
                                        onPress={() => handleJoinMeeting(interview.id)}
                                        className="flex-1 bg-[#007BFF] py-2 rounded-lg items-center"
                                    >
                                        <Text className="text-white text-sm font-semibold">Join Meeting</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        onPress={() => handleReschedule(interview.id)}
                                        className="flex-1 bg-[#141A2A] border border-gray-700 py-2 rounded-lg items-center"
                                    >
                                        <Text className="text-gray-300 text-sm font-semibold">Reschedule</Text>
                                    </TouchableOpacity>
                                </View>
                            </Animated.View>
                        ))}
                    </View>
                </Animated.View>

                {/* Completed Interviews */}
                {completedInterviews.length > 0 && (
                    <Animated.View entering={FadeIn.delay(400)} className="mb-4">
                        <Text className="text-white font-bold text-lg mb-3">Completed ({completedInterviews.length})</Text>
                        <View className="space-y-3">
                            {completedInterviews.map((interview, index) => (
                                <Animated.View key={interview.id} entering={FadeIn.delay(450 + index * 50)} className="bg-[#141A2A] rounded-2xl p-4 opacity-70">
                                    <View className="flex-row items-start justify-between mb-2">
                                        <View className="flex-1">
                                            <Text className="text-white font-semibold text-base mb-1">{interview.candidateName}</Text>
                                            <Text className="text-gray-400 text-sm mb-2">{interview.position}</Text>
                                            <View className="flex-row items-center gap-2">
                                                <View className="px-2 py-1 rounded-md" style={{ backgroundColor: `${getInterviewTypeColor(interview.type)}20` }}>
                                                    <Text style={{ color: getInterviewTypeColor(interview.type) }} className="text-xs font-semibold">
                                                        {interview.type}
                                                    </Text>
                                                </View>
                                            </View>
                                        </View>
                                        <View className="bg-gray-700 px-3 py-1.5 rounded-lg">
                                            <Text className="text-gray-400 text-xs font-semibold">{interview.status}</Text>
                                        </View>
                                    </View>
                                    <View className="flex-row items-center gap-4">
                                        <View className="flex-row items-center gap-1">
                                            <Ionicons name="calendar-outline" size={16} color="#6B7280" />
                                            <Text className="text-gray-400 text-sm">{interview.date}</Text>
                                        </View>
                                        <View className="flex-row items-center gap-1">
                                            <Ionicons name="time-outline" size={16} color="#6B7280" />
                                            <Text className="text-gray-400 text-sm">{interview.time}</Text>
                                        </View>
                                    </View>
                                </Animated.View>
                            ))}
                        </View>
                    </Animated.View>
                )}
            </ScrollView>

            {/* Reschedule Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View className="flex-1 justify-end bg-black/50">
                    <View className="bg-[#141A2A] rounded-t-3xl p-6">
                        <View className="flex-row justify-between items-center mb-6">
                            <Text className="text-white text-xl font-bold">Reschedule Interview</Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <Ionicons name="close" size={24} color="white" />
                            </TouchableOpacity>
                        </View>

                        <View className="space-y-4 mb-6">
                            <View>
                                <Text className="text-gray-400 mb-2">New Date</Text>
                                <TextInput
                                    value={newDate}
                                    onChangeText={setNewDate}
                                    placeholder="e.g., Tomorrow, Dec 25"
                                    placeholderTextColor="#6B7280"
                                    className="bg-[#0A0F1C] text-white p-4 rounded-xl border border-gray-800"
                                />
                            </View>
                            <View>
                                <Text className="text-gray-400 mb-2">New Time</Text>
                                <TextInput
                                    value={newTime}
                                    onChangeText={setNewTime}
                                    placeholder="e.g., 10:00 AM"
                                    placeholderTextColor="#6B7280"
                                    className="bg-[#0A0F1C] text-white p-4 rounded-xl border border-gray-800"
                                />
                            </View>
                        </View>

                        <TouchableOpacity
                            onPress={confirmReschedule}
                            className="bg-[#007BFF] py-4 rounded-xl items-center"
                        >
                            <Text className="text-white font-bold text-lg">Confirm Reschedule</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
}
