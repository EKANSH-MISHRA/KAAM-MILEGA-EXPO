import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import { JobSeeker } from '../data/mockData';
import { supabase } from '../utils/supabase';
import { useAuth } from '../context/AuthContext';

interface ApplicationsScreenProps {
    onBack: () => void;
    onNavigate: (screen: string) => void;
    onJobSeekerSelect: (jobSeeker: JobSeeker) => void;
}

export default function ApplicationsScreen({ onBack, onNavigate, onJobSeekerSelect }: ApplicationsScreenProps) {
    const { user } = useAuth();
    const [searchQuery, setSearchQuery] = useState('');
    const [filter, setFilter] = useState<'all' | 'pending' | 'reviewed' | 'shortlisted' | 'rejected'>('all');
    const [applications, setApplications] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    React.useEffect(() => {
        fetchApplications();
    }, [user]);

    const fetchApplications = async () => {
        if (!user) return;
        try {
            // Fetch applications for jobs posted by this user (company)
            const { data, error } = await supabase
                .from('applications')
                .select(`
                    *,
                    applicant:profiles(*),
                    job:jobs!inner(title, posted_by)
                `)
                .eq('job.posted_by', user.id)
                .order('created_at', { ascending: false });

            if (error) throw error;

            const formattedApps = data.map(app => ({
                id: app.id,
                candidateName: app.applicant.name,
                position: app.job.title,
                appliedDate: new Date(app.created_at).toLocaleDateString(),
                status: app.status,
                experience: app.applicant.experience ? `${app.applicant.experience.length} roles` : 'N/A', // Simplified
                rating: app.applicant.rating || 0,
                fullApplicant: app.applicant // Store full profile for view
            }));
            setApplications(formattedApps);
        } catch (error) {
            console.error('Error fetching applications:', error);
            Alert.alert('Error', 'Failed to load applications');
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = (appId: string, currentStatus: string) => {
        Alert.alert(
            'Update Application Status',
            'Choose a new status for this application:',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Shortlist', onPress: () => updateStatus(appId, 'shortlisted') },
                { text: 'Reject', style: 'destructive', onPress: () => updateStatus(appId, 'rejected') },
                { text: 'Mark Reviewed', onPress: () => updateStatus(appId, 'reviewed') },
                { text: 'Hire', onPress: () => updateStatus(appId, 'hired') },
            ]
        );
    };

    const updateStatus = async (appId: string, newStatus: string) => {
        try {
            const { error } = await supabase
                .from('applications')
                .update({ status: newStatus })
                .eq('id', appId);

            if (error) throw error;

            // Optimistic update
            setApplications(prev => prev.map(app =>
                app.id === appId ? { ...app, status: newStatus } : app
            ));
            Alert.alert('Success', `Application marked as ${newStatus}`);
        } catch (error) {
            console.error('Error updating status:', error);
            Alert.alert('Error', 'Failed to update status');
        }
    };

    const handleViewProfile = (app: any) => {
        const profile = app.fullApplicant;
        // Map application data to JobSeeker format
        const jobSeeker: JobSeeker = {
            id: profile.id,
            name: profile.name,
            title: profile.title || 'Job Seeker', // Fallback
            experience: profile.experience ? `${profile.experience.length} roles` : '0 years',
            skills: profile.skills || [],
            location: profile.location || 'Unknown',
            availability: 'Available',
            rating: profile.rating || 0,
            bio: profile.bio || '',
            email: profile.email || '',
            phone: profile.phone || '',
            expectedSalary: profile.expected_salary || '',
            education: profile.education ? JSON.stringify(profile.education) : '', // Simplified
            certifications: profile.certifications ? profile.certifications.map((c: any) => c.name) : [],
        };
        onJobSeekerSelect(jobSeeker);
        onNavigate('job-seeker-details');
    };

    const filteredApplications = applications.filter(app => {
        const matchesFilter = filter === 'all' || app.status.toLowerCase() === filter;
        const matchesSearch = app.candidateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            app.position.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'shortlisted': return '#00FFA3';
            case 'reviewed': return '#00D9FF';
            case 'pending': return '#FFB800';
            case 'rejected': return '#FF6B6B';
            case 'hired': return '#10B981';
            default: return '#6B7280';
        }
    };

    const statusCounts = {
        all: applications.length,
        pending: applications.filter(a => a.status === 'pending').length,
        reviewed: applications.filter(a => a.status === 'reviewed').length,
        shortlisted: applications.filter(a => a.status === 'shortlisted').length,
        rejected: applications.filter(a => a.status === 'rejected').length,
    };

    return (
        <View className="flex-1 bg-[#0A0F1C]">
            <View className="bg-[#141A2A] px-4 py-4 flex-row items-center justify-between">
                <TouchableOpacity onPress={onBack} className="w-10 h-10 rounded-full bg-[#0A0F1C] items-center justify-center">
                    <Ionicons name="arrow-back" size={24} color="white" />
                </TouchableOpacity>
                <Text className="text-white text-lg font-semibold">Applications Received</Text>
                <View className="w-10" />
            </View>

            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                {/* Search Bar */}
                <View className="px-4 py-4">
                    <View className="bg-[#141A2A] rounded-xl p-3 flex-row items-center gap-2">
                        <Ionicons name="search" size={20} color="#6B7280" />
                        <TextInput
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            placeholder="Search candidates or positions..."
                            placeholderTextColor="#6B7280"
                            className="flex-1 text-white"
                        />
                    </View>
                </View>

                {/* Filter Tabs */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-4 mb-4">
                    <View className="flex-row gap-2">
                        {(['all', 'pending', 'reviewed', 'shortlisted', 'rejected'] as const).map((status) => (
                            <TouchableOpacity
                                key={status}
                                onPress={() => setFilter(status)}
                                className={`px-4 py-2 rounded-lg ${filter === status ? 'bg-[#007BFF]' : 'bg-[#141A2A]'}`}
                            >
                                <Text className={`${filter === status ? 'text-white' : 'text-gray-400'} font-semibold capitalize`}>
                                    {status} ({statusCounts[status]})
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </ScrollView>

                {/* Applications List */}
                <View className="px-4 pb-4">
                    <Text className="text-white font-bold text-lg mb-3">
                        {filteredApplications.length} Application{filteredApplications.length !== 1 ? 's' : ''} Received
                    </Text>
                    <View className="space-y-3">
                        {filteredApplications.map((app, index) => (
                            <Animated.View key={app.id} entering={FadeIn.delay(index * 50)} className="bg-[#141A2A] rounded-2xl p-4">
                                <View className="flex-row items-start justify-between mb-3">
                                    <View className="flex-1">
                                        <Text className="text-white font-semibold text-base mb-1">{app.candidateName}</Text>
                                        <Text className="text-gray-400 text-sm mb-2">Applied for: {app.position}</Text>
                                        <View className="flex-row items-center gap-3">
                                            <View className="flex-row items-center gap-1">
                                                <Ionicons name="briefcase-outline" size={14} color="#6B7280" />
                                                <Text className="text-gray-400 text-xs">{app.experience}</Text>
                                            </View>
                                            <View className="flex-row items-center gap-1">
                                                <Ionicons name="star" size={14} color="#FFB800" />
                                                <Text className="text-[#FFB800] text-xs font-semibold">{app.rating}</Text>
                                            </View>
                                            <View className="flex-row items-center gap-1">
                                                <Ionicons name="time-outline" size={14} color="#6B7280" />
                                                <Text className="text-gray-400 text-xs">{app.appliedDate}</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View className="px-3 py-1.5 rounded-lg" style={{ backgroundColor: `${getStatusColor(app.status)}20` }}>
                                        <Text style={{ color: getStatusColor(app.status) }} className="text-xs font-semibold">
                                            {app.status}
                                        </Text>
                                    </View>
                                </View>

                                <View className="flex-row gap-2 mt-2">
                                    <TouchableOpacity
                                        onPress={() => handleViewProfile(app)}
                                        className="flex-1 bg-[#007BFF] py-2 rounded-lg items-center"
                                    >
                                        <Text className="text-white text-sm font-semibold">View Profile</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        onPress={() => handleUpdateStatus(app.id, app.status)}
                                        className="flex-1 bg-[#141A2A] border border-gray-700 py-2 rounded-lg items-center"
                                    >
                                        <Text className="text-gray-300 text-sm font-semibold">Update Status</Text>
                                    </TouchableOpacity>
                                </View>
                            </Animated.View>
                        ))}
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}
