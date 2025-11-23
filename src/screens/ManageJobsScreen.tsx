import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import Toast from 'react-native-toast-message';

interface ManageJobsScreenProps {
    onBack: () => void;
    onNavigate: (screen: string, data?: any) => void;
}

export default function ManageJobsScreen({ onBack, onNavigate }: ManageJobsScreenProps) {
    const [jobs, setJobs] = React.useState([
        { id: '1', title: 'Frontend Developer', type: 'Full-time', applicants: 54, status: 'Active', views: 1250, company: 'Tech Solutions Inc', location: 'Mumbai', salary: '₹8-12 LPA' },
        { id: '2', title: 'Backend Engineer', type: 'Contract', applicants: 31, status: 'Active', views: 980, company: 'Tech Solutions Inc', location: 'Bangalore', salary: '₹10-15 LPA' },
        { id: '3', title: 'UI/UX Designer', type: 'Full-time', applicants: 42, status: 'Active', views: 1100, company: 'Tech Solutions Inc', location: 'Delhi', salary: '₹6-10 LPA' },
        { id: '4', title: 'DevOps Engineer', type: 'Full-time', applicants: 28, status: 'Active', views: 850, company: 'Tech Solutions Inc', location: 'Pune', salary: '₹12-18 LPA' },
        { id: '5', title: 'Product Manager', type: 'Full-time', applicants: 36, status: 'Active', views: 1500, company: 'Tech Solutions Inc', location: 'Hyderabad', salary: '₹15-20 LPA' },
        { id: '6', title: 'Data Analyst', type: 'Full-time', applicants: 25, status: 'Active', views: 650, company: 'Tech Solutions Inc', location: 'Chennai', salary: '₹7-11 LPA' },
        { id: '7', title: 'Mobile Developer', type: 'Full-time', applicants: 19, status: 'Paused', views: 540, company: 'Tech Solutions Inc', location: 'Gurgaon', salary: '₹9-14 LPA' },
        { id: '8', title: 'HR Manager', type: 'Full-time', applicants: 22, status: 'Active', views: 610, company: 'Tech Solutions Inc', location: 'Noida', salary: '₹5-8 LPA' },
    ]);

    const handleEditJob = (job: any) => {
        onNavigate('edit-job', job);
    };

    const handlePauseJob = (jobId: string, currentStatus: string) => {
        const newStatus = currentStatus === 'Active' ? 'Paused' : 'Active';
        const action = currentStatus === 'Active' ? 'pause' : 'resume';

        Alert.alert(
            `${action === 'pause' ? 'Pause' : 'Resume'} Job Posting`,
            `Are you sure you want to ${action} this job?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: action === 'pause' ? 'Pause' : 'Resume',
                    onPress: () => {
                        setJobs(jobs.map(job =>
                            job.id === jobId ? { ...job, status: newStatus } : job
                        ));
                        Toast.show({
                            type: 'success',
                            text1: `Job ${newStatus}`,
                            text2: `Job has been ${newStatus.toLowerCase()}.`,
                        });
                    },
                },
            ]
        );
    };

    const handleDeleteJob = (jobId: string) => {
        Alert.alert(
            'Delete Job Posting',
            'Are you sure you want to delete this job? This action cannot be undone.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => {
                        setJobs(jobs.filter(job => job.id !== jobId));
                        Toast.show({
                            type: 'success',
                            text1: 'Job Deleted',
                            text2: 'Job posting has been removed.',
                        });
                    },
                },
            ]
        );
    };

    const handleBoostJob = (job: any) => {
        onNavigate('boost-job', job);
    };

    return (
        <View className="flex-1 bg-[#0A0F1C]">
            <View className="bg-[#141A2A] px-4 py-4 flex-row items-center justify-between">
                <TouchableOpacity onPress={onBack} className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center">
                    <Ionicons name="arrow-back" size={24} color="white" />
                </TouchableOpacity>
                <Text className="text-white text-lg font-semibold">Manage Jobs</Text>
                <View className="w-10" />
            </View>

            <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
                <Animated.View entering={FadeIn} className="mb-4">
                    <Text className="text-white font-bold text-lg mb-3">Active Job Postings</Text>
                    <View className="space-y-3">
                        {jobs.map((job, index) => (
                            <Animated.View key={job.id} entering={FadeIn.delay(index * 50)} className="bg-[#141A2A] rounded-2xl p-4">
                                <View className="flex-row items-start justify-between mb-3">
                                    <View className="flex-1">
                                        <Text className="text-white font-semibold text-base mb-1">{job.title}</Text>
                                        <View className="flex-row items-center gap-2 mb-2">
                                            <View className="bg-[#007BFF]/10 px-2 py-1 rounded-md">
                                                <Text className="text-[#007BFF] text-xs">{job.type}</Text>
                                            </View>
                                            <View className={`${job.status === 'Active' ? 'bg-[#00FFA3]/10' : 'bg-gray-700'} px-2 py-1 rounded-md`}>
                                                <Text className={`${job.status === 'Active' ? 'text-[#00FFA3]' : 'text-gray-400'} text-xs font-semibold`}>
                                                    {job.status}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                </View>

                                <View className="flex-row items-center gap-4 mb-3">
                                    <View className="flex-row items-center gap-1">
                                        <Ionicons name="people" size={16} color="#6B7280" />
                                        <Text className="text-gray-400 text-sm">{job.applicants} applicants</Text>
                                    </View>
                                    <View className="flex-row items-center gap-1">
                                        <Ionicons name="eye" size={16} color="#6B7280" />
                                        <Text className="text-gray-400 text-sm">{job.views} views</Text>
                                    </View>
                                </View>

                                <View className="flex-row gap-2">
                                    <TouchableOpacity
                                        onPress={() => handleEditJob(job)}
                                        className="flex-1 bg-[#007BFF] py-2 rounded-lg items-center"
                                    >
                                        <Text className="text-white text-sm font-semibold">Edit</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        onPress={() => handleBoostJob(job)}
                                        className="flex-1 bg-[#FFB800]/10 border border-[#FFB800]/30 py-2 rounded-lg items-center"
                                    >
                                        <Text className="text-[#FFB800] text-sm font-semibold">Boost</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        onPress={() => handlePauseJob(job.id, job.status)}
                                        className="flex-1 bg-[#00D9FF]/10 border border-[#00D9FF]/30 py-2 rounded-lg items-center"
                                    >
                                        <Text className="text-[#00D9FF] text-sm font-semibold">
                                            {job.status === 'Active' ? 'Pause' : 'Resume'}
                                        </Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        onPress={() => handleDeleteJob(job.id)}
                                        className="bg-[#FF6B6B]/10 border border-[#FF6B6B]/30 px-3 py-2 rounded-lg items-center"
                                    >
                                        <Ionicons name="trash-outline" size={18} color="#FF6B6B" />
                                    </TouchableOpacity>
                                </View>
                            </Animated.View>
                        ))}
                    </View>
                </Animated.View>
            </ScrollView>
        </View>
    );
}
