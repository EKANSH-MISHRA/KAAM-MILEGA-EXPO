import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert, FlatList, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '../utils/supabase';
import { useAuth } from '../context/AuthContext';

interface AdminDashboardScreenProps {
    onNavigate: (screen: string) => void;
    onLogout: () => void;
}

export default function AdminDashboardScreen({ onNavigate, onLogout }: AdminDashboardScreenProps) {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState<'users' | 'jobs' | 'analytics'>('users');
    const [users, setUsers] = useState<any[]>([]);
    const [jobs, setJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        if (user?.role !== 'admin') {
            Alert.alert('Access Denied', 'You do not have admin privileges.');
            onLogout();
            return;
        }
        fetchData();
    }, [activeTab]);

    const fetchData = async () => {
        setLoading(true);
        try {
            if (activeTab === 'users') {
                const { data, error } = await supabase
                    .from('profiles')
                    .select('*')
                    .order('created_at', { ascending: false });
                if (error) throw error;
                setUsers(data || []);
            } else if (activeTab === 'jobs') {
                const { data, error } = await supabase
                    .from('jobs')
                    .select('*, company:profiles(name)')
                    .order('created_at', { ascending: false });
                if (error) throw error;
                setJobs(data || []);
            }
        } catch (error) {
            console.error('Error fetching admin data:', error);
            Alert.alert('Error', 'Failed to fetch data');
        } finally {
            setLoading(false);
        }
    };

    const handleBanUser = async (userId: string, currentStatus: boolean) => {
        try {
            const { error } = await supabase
                .from('profiles')
                .update({ is_active: !currentStatus })
                .eq('id', userId);

            if (error) throw error;

            setUsers(prev => prev.map(u => u.id === userId ? { ...u, is_active: !currentStatus } : u));
            Alert.alert('Success', `User ${!currentStatus ? 'activated' : 'banned'} successfully.`);
        } catch (error) {
            console.error('Error updating user status:', error);
            Alert.alert('Error', 'Failed to update user status');
        }
    };

    const handleVerifyUser = async (userId: string) => {
        try {
            const { error } = await supabase
                .from('profiles')
                .update({ is_verified: true })
                .eq('id', userId);

            if (error) throw error;

            setUsers(prev => prev.map(u => u.id === userId ? { ...u, is_verified: true } : u));
            Alert.alert('Success', 'User verified successfully.');
        } catch (error) {
            console.error('Error verifying user:', error);
            Alert.alert('Error', 'Failed to verify user');
        }
    };

    const handleDeleteJob = async (jobId: string) => {
        Alert.alert(
            'Delete Job',
            'Are you sure you want to delete this job? This action cannot be undone.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            const { error } = await supabase
                                .from('jobs')
                                .delete()
                                .eq('id', jobId);

                            if (error) throw error;

                            setJobs(prev => prev.filter(j => j.id !== jobId));
                            Alert.alert('Success', 'Job deleted successfully.');
                        } catch (error) {
                            console.error('Error deleting job:', error);
                            Alert.alert('Error', 'Failed to delete job');
                        }
                    }
                }
            ]
        );
    };

    const renderUserItem = ({ item }: { item: any }) => (
        <View className="bg-[#141A2A] p-4 rounded-xl mb-3 border border-gray-800">
            <View className="flex-row justify-between items-start mb-2">
                <View>
                    <Text className="text-white font-bold text-lg">{item.name}</Text>
                    <Text className="text-gray-400 text-sm">{item.email}</Text>
                    <Text className="text-[#007BFF] text-xs uppercase mt-1">{item.role}</Text>
                </View>
                <View className={`px-2 py-1 rounded-full ${item.is_active ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                    <Text className={`${item.is_active ? 'text-green-500' : 'text-red-500'} text-xs font-bold`}>
                        {item.is_active ? 'ACTIVE' : 'BANNED'}
                    </Text>
                </View>
            </View>

            <View className="flex-row gap-3 mt-2">
                <TouchableOpacity
                    onPress={() => handleBanUser(item.id, item.is_active)}
                    className={`flex-1 py-2 rounded-lg items-center ${item.is_active ? 'bg-red-500/10 border border-red-500/50' : 'bg-green-500/10 border border-green-500/50'}`}
                >
                    <Text className={`${item.is_active ? 'text-red-500' : 'text-green-500'} font-semibold`}>
                        {item.is_active ? 'Ban User' : 'Activate'}
                    </Text>
                </TouchableOpacity>
                {!item.is_verified && (
                    <TouchableOpacity
                        onPress={() => handleVerifyUser(item.id)}
                        className="flex-1 bg-blue-500/10 border border-blue-500/50 py-2 rounded-lg items-center"
                    >
                        <Text className="text-blue-500 font-semibold">Verify</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );

    const renderJobItem = ({ item }: { item: any }) => (
        <View className="bg-[#141A2A] p-4 rounded-xl mb-3 border border-gray-800">
            <View className="flex-row justify-between items-start mb-2">
                <View className="flex-1">
                    <Text className="text-white font-bold text-lg">{item.title}</Text>
                    <Text className="text-gray-400 text-sm">{item.company?.name}</Text>
                    <Text className="text-gray-500 text-xs mt-1">Posted: {new Date(item.created_at).toLocaleDateString()}</Text>
                </View>
                <TouchableOpacity
                    onPress={() => handleDeleteJob(item.id)}
                    className="p-2 bg-red-500/10 rounded-lg"
                >
                    <Ionicons name="trash-outline" size={20} color="#EF4444" />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View className="flex-1 bg-[#0A0F1C]">
            <SafeAreaView edges={['top']} className="flex-1">
                {/* Header */}
                <View className="px-4 py-4 border-b border-gray-800 flex-row justify-between items-center">
                    <Text className="text-white text-2xl font-bold">Admin Dashboard</Text>
                    <TouchableOpacity onPress={onLogout} className="bg-gray-800 p-2 rounded-lg">
                        <Ionicons name="log-out-outline" size={20} color="white" />
                    </TouchableOpacity>
                </View>

                {/* Tabs */}
                <View className="flex-row px-4 py-4 gap-3">
                    {['users', 'jobs', 'analytics'].map((tab) => (
                        <TouchableOpacity
                            key={tab}
                            onPress={() => setActiveTab(tab as any)}
                            className={`px-4 py-2 rounded-full ${activeTab === tab ? 'bg-[#007BFF]' : 'bg-[#141A2A] border border-gray-700'}`}
                        >
                            <Text className={`font-semibold capitalize ${activeTab === tab ? 'text-white' : 'text-gray-400'}`}>
                                {tab}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Content */}
                <View className="flex-1 px-4">
                    {activeTab === 'users' && (
                        <FlatList
                            data={users}
                            renderItem={renderUserItem}
                            keyExtractor={item => item.id}
                            showsVerticalScrollIndicator={false}
                        />
                    )}

                    {activeTab === 'jobs' && (
                        <FlatList
                            data={jobs}
                            renderItem={renderJobItem}
                            keyExtractor={item => item.id}
                            showsVerticalScrollIndicator={false}
                        />
                    )}

                    {activeTab === 'analytics' && (
                        <View className="items-center justify-center flex-1">
                            <Text className="text-gray-500">Analytics coming soon...</Text>
                        </View>
                    )}
                </View>
            </SafeAreaView>
        </View>
    );
}
