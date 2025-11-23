import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, Alert, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CameraView, useCameraPermissions } from 'expo-camera';

interface ScanAndPayScreenProps {
    onBack: () => void;
}

const { width } = Dimensions.get('window');
const SCAN_SIZE = width * 0.7;

export default function ScanAndPayScreen({ onBack }: ScanAndPayScreenProps) {
    const [permission, requestPermission] = useCameraPermissions();
    const [scanned, setScanned] = useState(false);

    useEffect(() => {
        if (permission && !permission.granted) {
            // Optionally request permission again if it was denied but not permanently
            // For a better UX, you might want to direct the user to app settings if permission is permanently denied.
            // For now, we'll just let the UI handle the request.
        }
    }, [permission]);

    const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
        setScanned(true);
        Alert.alert(
            'Scanned!',
            `Data: ${data}`,
            [
                { text: 'Cancel', onPress: () => setScanned(false), style: 'cancel' },
                {
                    text: 'Pay Now', onPress: () => {
                        Alert.alert('Success', 'Payment Successful!');
                        onBack();
                    }
                }
            ]
        );
    };

    if (!permission) {
        // Camera permissions are still loading
        return <View className="flex-1 bg-black" />;
    }

    if (!permission.granted) {
        // Camera permissions are not granted yet
        return (
            <View className="flex-1 bg-[#0A0F1C] items-center justify-center p-4">
                <Text className="text-white text-center mb-4">We need your permission to show the camera</Text>
                <TouchableOpacity onPress={requestPermission} className="bg-[#00FFA3] px-6 py-3 rounded-full">
                    <Text className="text-black font-bold">Grant Permission</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={onBack} className="mt-4">
                    <Text className="text-gray-400">Cancel</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View className="flex-1 bg-black">
            <SafeAreaView className="flex-1">
                {/* Header */}
                <View className="px-4 py-4 flex-row items-center justify-between z-10 absolute top-10 left-0 right-0">
                    <TouchableOpacity
                        onPress={onBack}
                        className="w-10 h-10 rounded-full bg-black/50 items-center justify-center border border-white/20"
                    >
                        <Ionicons name="close" size={24} color="white" />
                    </TouchableOpacity>
                    <Text className="text-white text-lg font-bold">Scan & Pay</Text>
                    <TouchableOpacity
                        onPress={() => Alert.alert('Info', 'Align QR code within the frame')}
                        className="w-10 h-10 rounded-full bg-black/50 items-center justify-center border border-white/20"
                    >
                        <Ionicons name="help" size={24} color="white" />
                    </TouchableOpacity>
                </View>

                {/* Camera View */}
                <CameraView
                    style={StyleSheet.absoluteFillObject}
                    facing="back"
                    onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
                    barcodeScannerSettings={{
                        barcodeTypes: ["qr"],
                    }}
                />

                {/* Overlay */}
                <View className="absolute inset-0 bg-black/60">
                    <View className="flex-1 items-center justify-center">
                        {/* Transparent Cutout */}
                        <View
                            style={{ width: SCAN_SIZE, height: SCAN_SIZE }}
                            className="relative bg-transparent"
                        >
                            {/* Corner Markers */}
                            <View className="absolute top-0 left-0 w-10 h-10 border-t-4 border-l-4 border-[#00FFA3] rounded-tl-xl" />
                            <View className="absolute top-0 right-0 w-10 h-10 border-t-4 border-r-4 border-[#00FFA3] rounded-tr-xl" />
                            <View className="absolute bottom-0 left-0 w-10 h-10 border-b-4 border-l-4 border-[#00FFA3] rounded-bl-xl" />
                            <View className="absolute bottom-0 right-0 w-10 h-10 border-b-4 border-r-4 border-[#00FFA3] rounded-br-xl" />

                            {/* Scanning Line Animation */}
                            <View className="absolute top-1/2 left-0 right-0 h-0.5 bg-[#00FFA3] shadow-[0_0_10px_#00FFA3]" />
                        </View>
                        <Text className="text-white mt-8 font-medium tracking-wide bg-black/50 px-4 py-2 rounded-full overflow-hidden">
                            Align QR code within the frame
                        </Text>
                    </View>
                </View>
            </SafeAreaView>
        </View>
    );
}
