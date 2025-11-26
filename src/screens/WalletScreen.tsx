import React from 'react';
import { View, Text, TouchableOpacity, FlatList, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useAuth } from '../context/AuthContext';

interface WalletScreenProps {
    onBack: () => void;
    onNavigate: (screen: string) => void;
}

const transactions = [
    {
        id: '1',
        title: 'Added Money',
        date: 'Today, 10:30 AM',
        amount: '+₹500',
        type: 'credit',
    },
    {
        id: '2',
        title: 'Service Payment',
        date: 'Yesterday, 04:15 PM',
        amount: '-₹250',
        type: 'debit',
    },
    {
        id: '3',
        title: 'Referral Bonus',
        date: '18 Nov, 09:00 AM',
        amount: '+₹100',
        type: 'credit',
    },
];

export default function WalletScreen({ onBack, onNavigate }: WalletScreenProps) {
    const { user } = useAuth();

    const renderTransactionItem = ({ item, index }: { item: typeof transactions[0]; index: number }) => (
        <Animated.View entering={FadeIn.delay(index * 100)}>
            <View className="w-full bg-[#141A2A] rounded-2xl p-4 mb-3 flex-row items-center justify-between">
                <View className="flex-row items-center gap-3">
                    <View className={`w-10 h-10 rounded-full items-center justify-center ${item.type === 'credit' ? 'bg-green-500/10' : 'bg-red-500/10'
                        }`}>
                        <Ionicons
                            name={item.type === 'credit' ? 'arrow-down' : 'arrow-up'}
                            size={20}
                            color={item.type === 'credit' ? '#10B981' : '#EF4444'}
                        />
                    </View>
                    <View>
                        <Text className="text-white font-semibold">{item.title}</Text>
                        <Text className="text-gray-400 text-xs">{item.date}</Text>
                    </View>
                </View>
                <Text className={`font-bold ${item.type === 'credit' ? 'text-green-500' : 'text-red-500'
                    }`}>{item.amount}</Text>
            </View>
        </Animated.View>
    );

    return (
        <View className="flex-1 bg-[#0A0F1C]">
            <SafeAreaView edges={['top']} className="flex-1">
                <View className="px-4 py-4 flex-row items-center gap-3">
                    <TouchableOpacity
                        onPress={onBack}
                        className="w-10 h-10 rounded-full bg-[#141A2A] items-center justify-center"
                    >
                        <Ionicons name="arrow-back" size={24} color="white" />
                    </TouchableOpacity>
                    <Text className="text-white text-xl font-semibold">Wallet</Text>
                </View>

                <View className="px-4 mb-6">
                    <LinearGradient
                        colors={['#007BFF', '#00D9FF']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        className="rounded-3xl p-6"
                    >
                        <Text className="text-white/80 mb-1">Total Balance</Text>
                        <Text className="text-white text-4xl font-bold mb-6">
                            ₹{(user?.wallet_balance || 0).toFixed(2)}
                        </Text>
                        <View className="flex-row gap-4">
                            <TouchableOpacity
                                onPress={() => onNavigate('add-money')}
                                className="bg-white/20 px-6 py-3 rounded-xl flex-row items-center gap-2"
                            >
                                <Ionicons name="add-circle-outline" size={20} color="white" />
                                <Text className="text-white font-semibold">Add Money</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => onNavigate('scan-and-pay')}
                                className="bg-white/20 px-6 py-3 rounded-xl flex-row items-center gap-2"
                            >
                                <Ionicons name="scan-outline" size={20} color="white" />
                                <Text className="text-white font-semibold">Scan & Pay</Text>
                            </TouchableOpacity>
                        </View>
                    </LinearGradient>
                </View>

                <View className="flex-1 px-4">
                    <Text className="text-white text-lg font-semibold mb-4">Recent Transactions</Text>
                    <FlatList
                        data={transactions}
                        renderItem={renderTransactionItem}
                        keyExtractor={(item) => item.id}
                        showsVerticalScrollIndicator={false}
                    />
                </View>
            </SafeAreaView>
        </View>
    );
}
