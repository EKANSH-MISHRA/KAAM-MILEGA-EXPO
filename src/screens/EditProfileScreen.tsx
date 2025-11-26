import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView, Alert, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';

interface EditProfileScreenProps {
    onBack: () => void;
}

export default function EditProfileScreen({ onBack }: EditProfileScreenProps) {
    const { user, updateProfile } = useAuth();

    // Basic Info
    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');
    const [phone, setPhone] = useState(user?.phone || '');
    const [bio, setBio] = useState(user?.bio || '');
    const [location, setLocation] = useState(user?.location || '');

    // Skills
    const [skills, setSkills] = useState<string[]>(user?.skills || []);
    const [newSkill, setNewSkill] = useState('');

    // Experience
    const [experience, setExperience] = useState(user?.experience || []);
    const [showExpModal, setShowExpModal] = useState(false);
    const [editingExpIndex, setEditingExpIndex] = useState<number | null>(null);
    const [expForm, setExpForm] = useState({
        company: '',
        role: '',
        startDate: '',
        endDate: '',
        current: false,
        description: ''
    });

    // Education
    const [education, setEducation] = useState(user?.education || []);
    const [showEduModal, setShowEduModal] = useState(false);
    const [editingEduIndex, setEditingEduIndex] = useState<number | null>(null);
    const [eduForm, setEduForm] = useState({
        institution: '',
        degree: '',
        field: '',
        startYear: '',
        endYear: '',
        current: false
    });

    // Certifications
    const [certifications, setCertifications] = useState(user?.certifications || []);
    const [showCertModal, setShowCertModal] = useState(false);
    const [editingCertIndex, setEditingCertIndex] = useState<number | null>(null);
    const [certForm, setCertForm] = useState({
        name: '',
        issuer: '',
        year: ''
    });

    const handleSave = async () => {
        if (!name.trim()) {
            Alert.alert('Error', 'Name is required');
            return;
        }

        try {
            const updatedUser = {
                name,
                email,
                phone,
                bio,
                location,
                skills,
                experience,
                education,
                certifications
            };
            const { error } = await updateProfile(updatedUser);
            if (error) throw error;

            Alert.alert('Success', 'Profile updated successfully!', [
                { text: 'OK', onPress: onBack },
            ]);
        } catch (error) {
            Alert.alert('Error', 'Failed to update profile');
        }
    };

    // Skills functions
    const addSkill = () => {
        if (newSkill.trim() && !skills.includes(newSkill.trim())) {
            setSkills([...skills, newSkill.trim()]);
            setNewSkill('');
        }
    };

    const removeSkill = (skill: string) => {
        setSkills(skills.filter(s => s !== skill));
    };

    // Experience functions
    const openExpModal = (index?: number) => {
        if (index !== undefined) {
            setEditingExpIndex(index);
            const exp = experience[index];
            setExpForm({
                company: exp.company,
                role: exp.role,
                startDate: exp.startDate,
                endDate: exp.endDate || '',
                current: exp.current || false,
                description: exp.description
            });
        } else {
            setEditingExpIndex(null);
            setExpForm({
                company: '',
                role: '',
                startDate: '',
                endDate: '',
                current: false,
                description: ''
            });
        }
        setShowExpModal(true);
    };

    const saveExperience = () => {
        if (!expForm.company.trim() || !expForm.role.trim()) {
            Alert.alert('Error', 'Company and Role are required');
            return;
        }

        const newExp = {
            id: editingExpIndex !== null ? experience[editingExpIndex].id : Date.now().toString(),
            ...expForm
        };

        if (editingExpIndex !== null) {
            const updated = [...experience];
            updated[editingExpIndex] = newExp;
            setExperience(updated);
        } else {
            setExperience([...experience, newExp]);
        }
        setShowExpModal(false);
    };

    const deleteExperience = (index: number) => {
        Alert.alert('Delete Experience', 'Are you sure?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete', style: 'destructive', onPress: () => {
                    setExperience(experience.filter((_, i) => i !== index));
                }
            }
        ]);
    };

    // Education functions
    const openEduModal = (index?: number) => {
        if (index !== undefined) {
            setEditingEduIndex(index);
            const edu = education[index];
            setEduForm({
                institution: edu.institution,
                degree: edu.degree,
                field: edu.field,
                startYear: edu.startYear,
                endYear: edu.endYear || '',
                current: edu.current || false
            });
        } else {
            setEditingEduIndex(null);
            setEduForm({
                institution: '',
                degree: '',
                field: '',
                startYear: '',
                endYear: '',
                current: false
            });
        }
        setShowEduModal(true);
    };

    const saveEducation = () => {
        if (!eduForm.institution.trim() || !eduForm.degree.trim()) {
            Alert.alert('Error', 'Institution and Degree are required');
            return;
        }

        const newEdu = {
            id: editingEduIndex !== null ? education[editingEduIndex].id : Date.now().toString(),
            ...eduForm
        };

        if (editingEduIndex !== null) {
            const updated = [...education];
            updated[editingEduIndex] = newEdu;
            setEducation(updated);
        } else {
            setEducation([...education, newEdu]);
        }
        setShowEduModal(false);
    };

    const deleteEducation = (index: number) => {
        Alert.alert('Delete Education', 'Are you sure?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete', style: 'destructive', onPress: () => {
                    setEducation(education.filter((_, i) => i !== index));
                }
            }
        ]);
    };

    // Certification functions
    const openCertModal = (index?: number) => {
        if (index !== undefined) {
            setEditingCertIndex(index);
            const cert = certifications[index];
            setCertForm({
                name: cert.name,
                issuer: cert.issuer,
                year: cert.year
            });
        } else {
            setEditingCertIndex(null);
            setCertForm({
                name: '',
                issuer: '',
                year: ''
            });
        }
        setShowCertModal(true);
    };

    const saveCertification = () => {
        if (!certForm.name.trim() || !certForm.issuer.trim()) {
            Alert.alert('Error', 'Name and Issuer are required');
            return;
        }

        const newCert = {
            id: editingCertIndex !== null ? certifications[editingCertIndex].id : Date.now().toString(),
            ...certForm
        };

        if (editingCertIndex !== null) {
            const updated = [...certifications];
            updated[editingCertIndex] = newCert;
            setCertifications(updated);
        } else {
            setCertifications([...certifications, newCert]);
        }
        setShowCertModal(false);
    };

    const deleteCertification = (index: number) => {
        Alert.alert('Delete Certification', 'Are you sure?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete', style: 'destructive', onPress: () => {
                    setCertifications(certifications.filter((_, i) => i !== index));
                }
            }
        ]);
    };

    return (
        <View className="flex-1 bg-[#0A0F1C]">
            <SafeAreaView edges={['top']} className="flex-1">
                {/* Header */}
                <View className="px-4 py-4 flex-row items-center justify-between border-b border-gray-800">
                    <TouchableOpacity
                        onPress={onBack}
                        className="w-10 h-10 rounded-full bg-[#141A2A] items-center justify-center"
                    >
                        <Ionicons name="arrow-back" size={24} color="white" />
                    </TouchableOpacity>
                    <Text className="text-white text-xl font-semibold">Edit Profile</Text>
                    <TouchableOpacity onPress={handleSave}>
                        <Text className="text-[#007BFF] font-semibold text-lg">Save</Text>
                    </TouchableOpacity>
                </View>

                <ScrollView className="flex-1 px-4 py-6" showsVerticalScrollIndicator={false}>
                    {/* Basic Information */}
                    <View className="mb-6">
                        <Text className="text-white text-lg font-bold mb-4">Basic Information</Text>

                        <View className="mb-4">
                            <Text className="text-gray-400 mb-2 font-medium">Full Name *</Text>
                            <View className="bg-[#141A2A] rounded-xl px-4 py-3 border border-gray-700">
                                <TextInput
                                    value={name}
                                    onChangeText={setName}
                                    placeholder="Enter your full name"
                                    placeholderTextColor="#6B7280"
                                    className="text-white text-base"
                                />
                            </View>
                        </View>

                        <View className="mb-4">
                            <Text className="text-gray-400 mb-2 font-medium">Email Address</Text>
                            <View className="bg-[#141A2A] rounded-xl px-4 py-3 border border-gray-700">
                                <TextInput
                                    value={email}
                                    onChangeText={setEmail}
                                    placeholder="Enter your email"
                                    placeholderTextColor="#6B7280"
                                    keyboardType="email-address"
                                    className="text-white text-base"
                                />
                            </View>
                        </View>

                        <View className="mb-4">
                            <Text className="text-gray-400 mb-2 font-medium">Phone Number</Text>
                            <View className="bg-[#141A2A] rounded-xl px-4 py-3 border border-gray-700">
                                <TextInput
                                    value={phone}
                                    onChangeText={setPhone}
                                    placeholder="Enter your phone number"
                                    placeholderTextColor="#6B7280"
                                    keyboardType="phone-pad"
                                    className="text-white text-base"
                                />
                            </View>
                        </View>

                        <View className="mb-4">
                            <Text className="text-gray-400 mb-2 font-medium">Bio</Text>
                            <View className="bg-[#141A2A] rounded-xl px-4 py-3 border border-gray-700">
                                <TextInput
                                    value={bio}
                                    onChangeText={setBio}
                                    placeholder="Tell us about yourself"
                                    placeholderTextColor="#6B7280"
                                    multiline
                                    numberOfLines={4}
                                    className="text-white text-base h-24"
                                    textAlignVertical="top"
                                />
                            </View>
                        </View>

                        <View className="mb-4">
                            <Text className="text-gray-400 mb-2 font-medium">Location</Text>
                            <View className="bg-[#141A2A] rounded-xl px-4 py-3 border border-gray-700">
                                <TextInput
                                    value={location}
                                    onChangeText={setLocation}
                                    placeholder="Enter your location"
                                    placeholderTextColor="#6B7280"
                                    className="text-white text-base"
                                />
                            </View>
                        </View>
                    </View>

                    {/* Skills Section */}
                    <View className="mb-6">
                        <Text className="text-white text-lg font-bold mb-4">Skills</Text>

                        <View className="flex-row mb-3">
                            <View className="flex-1 bg-[#141A2A] rounded-xl px-4 py-3 border border-gray-700 mr-2">
                                <TextInput
                                    value={newSkill}
                                    onChangeText={setNewSkill}
                                    placeholder="Add a skill"
                                    placeholderTextColor="#6B7280"
                                    className="text-white text-base"
                                    onSubmitEditing={addSkill}
                                />
                            </View>
                            <TouchableOpacity
                                onPress={addSkill}
                                className="bg-[#007BFF] rounded-xl px-6 items-center justify-center"
                            >
                                <Ionicons name="add" size={24} color="white" />
                            </TouchableOpacity>
                        </View>

                        <View className="flex-row flex-wrap gap-2">
                            {skills.map((skill, index) => (
                                <View key={index} className="bg-[#007BFF]/20 border border-[#007BFF]/30 rounded-full px-4 py-2 flex-row items-center gap-2">
                                    <Text className="text-[#007BFF] font-medium">{skill}</Text>
                                    <TouchableOpacity onPress={() => removeSkill(skill)}>
                                        <Ionicons name="close-circle" size={18} color="#007BFF" />
                                    </TouchableOpacity>
                                </View>
                            ))}
                        </View>
                    </View>

                    {/* Experience Section */}
                    <View className="mb-6">
                        <View className="flex-row items-center justify-between mb-4">
                            <Text className="text-white text-lg font-bold">Experience</Text>
                            <TouchableOpacity
                                onPress={() => openExpModal()}
                                className="bg-[#007BFF] rounded-full px-4 py-2 flex-row items-center gap-2"
                            >
                                <Ionicons name="add" size={20} color="white" />
                                <Text className="text-white font-semibold">Add</Text>
                            </TouchableOpacity>
                        </View>

                        {experience.map((exp, index) => (
                            <View key={exp.id} className="bg-[#141A2A] rounded-xl p-4 mb-3 border border-gray-700">
                                <View className="flex-row justify-between items-start mb-2">
                                    <View className="flex-1">
                                        <Text className="text-white font-bold text-base">{exp.role}</Text>
                                        <Text className="text-gray-400">{exp.company}</Text>
                                        <Text className="text-gray-500 text-sm">
                                            {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                                        </Text>
                                    </View>
                                    <View className="flex-row gap-2">
                                        <TouchableOpacity onPress={() => openExpModal(index)}>
                                            <Ionicons name="create-outline" size={20} color="#007BFF" />
                                        </TouchableOpacity>
                                        <TouchableOpacity onPress={() => deleteExperience(index)}>
                                            <Ionicons name="trash-outline" size={20} color="#EF4444" />
                                        </TouchableOpacity>
                                    </View>
                                </View>
                                {exp.description ? (
                                    <Text className="text-gray-400 text-sm mt-2">{exp.description}</Text>
                                ) : null}
                            </View>
                        ))}
                    </View>

                    {/* Education Section */}
                    <View className="mb-6">
                        <View className="flex-row items-center justify-between mb-4">
                            <Text className="text-white text-lg font-bold">Education</Text>
                            <TouchableOpacity
                                onPress={() => openEduModal()}
                                className="bg-[#007BFF] rounded-full px-4 py-2 flex-row items-center gap-2"
                            >
                                <Ionicons name="add" size={20} color="white" />
                                <Text className="text-white font-semibold">Add</Text>
                            </TouchableOpacity>
                        </View>

                        {education.map((edu, index) => (
                            <View key={edu.id} className="bg-[#141A2A] rounded-xl p-4 mb-3 border border-gray-700">
                                <View className="flex-row justify-between items-start">
                                    <View className="flex-1">
                                        <Text className="text-white font-bold text-base">{edu.degree}</Text>
                                        <Text className="text-gray-400">{edu.institution}</Text>
                                        <Text className="text-gray-500 text-sm">{edu.field}</Text>
                                        <Text className="text-gray-500 text-sm">
                                            {edu.startYear} - {edu.current ? 'Present' : edu.endYear}
                                        </Text>
                                    </View>
                                    <View className="flex-row gap-2">
                                        <TouchableOpacity onPress={() => openEduModal(index)}>
                                            <Ionicons name="create-outline" size={20} color="#007BFF" />
                                        </TouchableOpacity>
                                        <TouchableOpacity onPress={() => deleteEducation(index)}>
                                            <Ionicons name="trash-outline" size={20} color="#EF4444" />
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </View>
                        ))}
                    </View>

                    {/* Certifications Section */}
                    <View className="mb-6">
                        <View className="flex-row items-center justify-between mb-4">
                            <Text className="text-white text-lg font-bold">Certifications</Text>
                            <TouchableOpacity
                                onPress={() => openCertModal()}
                                className="bg-[#007BFF] rounded-full px-4 py-2 flex-row items-center gap-2"
                            >
                                <Ionicons name="add" size={20} color="white" />
                                <Text className="text-white font-semibold">Add</Text>
                            </TouchableOpacity>
                        </View>

                        {certifications.map((cert, index) => (
                            <View key={cert.id} className="bg-[#141A2A] rounded-xl p-4 mb-3 border border-gray-700">
                                <View className="flex-row justify-between items-start">
                                    <View className="flex-1">
                                        <Text className="text-white font-bold text-base">{cert.name}</Text>
                                        <Text className="text-gray-400">{cert.issuer}</Text>
                                        <Text className="text-gray-500 text-sm">{cert.year}</Text>
                                    </View>
                                    <View className="flex-row gap-2">
                                        <TouchableOpacity onPress={() => openCertModal(index)}>
                                            <Ionicons name="create-outline" size={20} color="#007BFF" />
                                        </TouchableOpacity>
                                        <TouchableOpacity onPress={() => deleteCertification(index)}>
                                            <Ionicons name="trash-outline" size={20} color="#EF4444" />
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </View>
                        ))}
                    </View>
                </ScrollView>

                {/* Experience Modal */}
                <Modal visible={showExpModal} animationType="slide" transparent>
                    <View className="flex-1 bg-black/50 justify-end">
                        <View className="bg-[#0A0F1C] rounded-t-3xl p-6" style={{ maxHeight: '80%' }}>
                            <View className="flex-row justify-between items-center mb-4">
                                <Text className="text-white text-xl font-bold">
                                    {editingExpIndex !== null ? 'Edit' : 'Add'} Experience
                                </Text>
                                <TouchableOpacity onPress={() => setShowExpModal(false)}>
                                    <Ionicons name="close" size={28} color="white" />
                                </TouchableOpacity>
                            </View>

                            <ScrollView showsVerticalScrollIndicator={false}>
                                <View className="mb-4">
                                    <Text className="text-gray-400 mb-2">Company *</Text>
                                    <View className="bg-[#141A2A] rounded-xl px-4 py-3 border border-gray-700">
                                        <TextInput
                                            value={expForm.company}
                                            onChangeText={(text) => setExpForm({ ...expForm, company: text })}
                                            placeholder="Company name"
                                            placeholderTextColor="#6B7280"
                                            className="text-white"
                                        />
                                    </View>
                                </View>

                                <View className="mb-4">
                                    <Text className="text-gray-400 mb-2">Role *</Text>
                                    <View className="bg-[#141A2A] rounded-xl px-4 py-3 border border-gray-700">
                                        <TextInput
                                            value={expForm.role}
                                            onChangeText={(text) => setExpForm({ ...expForm, role: text })}
                                            placeholder="Job title"
                                            placeholderTextColor="#6B7280"
                                            className="text-white"
                                        />
                                    </View>
                                </View>

                                <View className="mb-4">
                                    <Text className="text-gray-400 mb-2">Start Date</Text>
                                    <View className="bg-[#141A2A] rounded-xl px-4 py-3 border border-gray-700">
                                        <TextInput
                                            value={expForm.startDate}
                                            onChangeText={(text) => setExpForm({ ...expForm, startDate: text })}
                                            placeholder="e.g., Jan 2020"
                                            placeholderTextColor="#6B7280"
                                            className="text-white"
                                        />
                                    </View>
                                </View>

                                <TouchableOpacity
                                    onPress={() => setExpForm({ ...expForm, current: !expForm.current })}
                                    className="flex-row items-center mb-4"
                                >
                                    <View className={`w-6 h-6 rounded border-2 ${expForm.current ? 'bg-[#007BFF] border-[#007BFF]' : 'border-gray-600'} items-center justify-center mr-3`}>
                                        {expForm.current && <Ionicons name="checkmark" size={16} color="white" />}
                                    </View>
                                    <Text className="text-white">I currently work here</Text>
                                </TouchableOpacity>

                                {!expForm.current && (
                                    <View className="mb-4">
                                        <Text className="text-gray-400 mb-2">End Date</Text>
                                        <View className="bg-[#141A2A] rounded-xl px-4 py-3 border border-gray-700">
                                            <TextInput
                                                value={expForm.endDate}
                                                onChangeText={(text) => setExpForm({ ...expForm, endDate: text })}
                                                placeholder="e.g., Dec 2022"
                                                placeholderTextColor="#6B7280"
                                                className="text-white"
                                            />
                                        </View>
                                    </View>
                                )}

                                <View className="mb-4">
                                    <Text className="text-gray-400 mb-2">Description</Text>
                                    <View className="bg-[#141A2A] rounded-xl px-4 py-3 border border-gray-700">
                                        <TextInput
                                            value={expForm.description}
                                            onChangeText={(text) => setExpForm({ ...expForm, description: text })}
                                            placeholder="Describe your responsibilities"
                                            placeholderTextColor="#6B7280"
                                            multiline
                                            numberOfLines={4}
                                            className="text-white h-24"
                                            textAlignVertical="top"
                                        />
                                    </View>
                                </View>

                                <TouchableOpacity
                                    onPress={saveExperience}
                                    className="bg-[#007BFF] rounded-xl py-4 items-center mt-4"
                                >
                                    <Text className="text-white font-bold text-lg">Save</Text>
                                </TouchableOpacity>
                            </ScrollView>
                        </View>
                    </View>
                </Modal>

                {/* Education Modal */}
                <Modal visible={showEduModal} animationType="slide" transparent>
                    <View className="flex-1 bg-black/50 justify-end">
                        <View className="bg-[#0A0F1C] rounded-t-3xl p-6" style={{ maxHeight: '80%' }}>
                            <View className="flex-row justify-between items-center mb-4">
                                <Text className="text-white text-xl font-bold">
                                    {editingEduIndex !== null ? 'Edit' : 'Add'} Education
                                </Text>
                                <TouchableOpacity onPress={() => setShowEduModal(false)}>
                                    <Ionicons name="close" size={28} color="white" />
                                </TouchableOpacity>
                            </View>

                            <ScrollView showsVerticalScrollIndicator={false}>
                                <View className="mb-4">
                                    <Text className="text-gray-400 mb-2">Institution *</Text>
                                    <View className="bg-[#141A2A] rounded-xl px-4 py-3 border border-gray-700">
                                        <TextInput
                                            value={eduForm.institution}
                                            onChangeText={(text) => setEduForm({ ...eduForm, institution: text })}
                                            placeholder="School/University name"
                                            placeholderTextColor="#6B7280"
                                            className="text-white"
                                        />
                                    </View>
                                </View>

                                <View className="mb-4">
                                    <Text className="text-gray-400 mb-2">Degree *</Text>
                                    <View className="bg-[#141A2A] rounded-xl px-4 py-3 border border-gray-700">
                                        <TextInput
                                            value={eduForm.degree}
                                            onChangeText={(text) => setEduForm({ ...eduForm, degree: text })}
                                            placeholder="e.g., Bachelor's, Master's"
                                            placeholderTextColor="#6B7280"
                                            className="text-white"
                                        />
                                    </View>
                                </View>

                                <View className="mb-4">
                                    <Text className="text-gray-400 mb-2">Field of Study</Text>
                                    <View className="bg-[#141A2A] rounded-xl px-4 py-3 border border-gray-700">
                                        <TextInput
                                            value={eduForm.field}
                                            onChangeText={(text) => setEduForm({ ...eduForm, field: text })}
                                            placeholder="e.g., Computer Science"
                                            placeholderTextColor="#6B7280"
                                            className="text-white"
                                        />
                                    </View>
                                </View>

                                <View className="mb-4">
                                    <Text className="text-gray-400 mb-2">Start Year</Text>
                                    <View className="bg-[#141A2A] rounded-xl px-4 py-3 border border-gray-700">
                                        <TextInput
                                            value={eduForm.startYear}
                                            onChangeText={(text) => setEduForm({ ...eduForm, startYear: text })}
                                            placeholder="e.g., 2018"
                                            placeholderTextColor="#6B7280"
                                            keyboardType="numeric"
                                            className="text-white"
                                        />
                                    </View>
                                </View>

                                <TouchableOpacity
                                    onPress={() => setEduForm({ ...eduForm, current: !eduForm.current })}
                                    className="flex-row items-center mb-4"
                                >
                                    <View className={`w-6 h-6 rounded border-2 ${eduForm.current ? 'bg-[#007BFF] border-[#007BFF]' : 'border-gray-600'} items-center justify-center mr-3`}>
                                        {eduForm.current && <Ionicons name="checkmark" size={16} color="white" />}
                                    </View>
                                    <Text className="text-white">I currently study here</Text>
                                </TouchableOpacity>

                                {!eduForm.current && (
                                    <View className="mb-4">
                                        <Text className="text-gray-400 mb-2">End Year</Text>
                                        <View className="bg-[#141A2A] rounded-xl px-4 py-3 border border-gray-700">
                                            <TextInput
                                                value={eduForm.endYear}
                                                onChangeText={(text) => setEduForm({ ...eduForm, endYear: text })}
                                                placeholder="e.g., 2022"
                                                placeholderTextColor="#6B7280"
                                                keyboardType="numeric"
                                                className="text-white"
                                            />
                                        </View>
                                    </View>
                                )}

                                <TouchableOpacity
                                    onPress={saveEducation}
                                    className="bg-[#007BFF] rounded-xl py-4 items-center mt-4"
                                >
                                    <Text className="text-white font-bold text-lg">Save</Text>
                                </TouchableOpacity>
                            </ScrollView>
                        </View>
                    </View>
                </Modal>

                {/* Certification Modal */}
                <Modal visible={showCertModal} animationType="slide" transparent>
                    <View className="flex-1 bg-black/50 justify-end">
                        <View className="bg-[#0A0F1C] rounded-t-3xl p-6" style={{ maxHeight: '70%' }}>
                            <View className="flex-row justify-between items-center mb-4">
                                <Text className="text-white text-xl font-bold">
                                    {editingCertIndex !== null ? 'Edit' : 'Add'} Certification
                                </Text>
                                <TouchableOpacity onPress={() => setShowCertModal(false)}>
                                    <Ionicons name="close" size={28} color="white" />
                                </TouchableOpacity>
                            </View>

                            <ScrollView showsVerticalScrollIndicator={false}>
                                <View className="mb-4">
                                    <Text className="text-gray-400 mb-2">Certification Name *</Text>
                                    <View className="bg-[#141A2A] rounded-xl px-4 py-3 border border-gray-700">
                                        <TextInput
                                            value={certForm.name}
                                            onChangeText={(text) => setCertForm({ ...certForm, name: text })}
                                            placeholder="e.g., AWS Certified Developer"
                                            placeholderTextColor="#6B7280"
                                            className="text-white"
                                        />
                                    </View>
                                </View>

                                <View className="mb-4">
                                    <Text className="text-gray-400 mb-2">Issuing Organization *</Text>
                                    <View className="bg-[#141A2A] rounded-xl px-4 py-3 border border-gray-700">
                                        <TextInput
                                            value={certForm.issuer}
                                            onChangeText={(text) => setCertForm({ ...certForm, issuer: text })}
                                            placeholder="e.g., Amazon Web Services"
                                            placeholderTextColor="#6B7280"
                                            className="text-white"
                                        />
                                    </View>
                                </View>

                                <View className="mb-4">
                                    <Text className="text-gray-400 mb-2">Year</Text>
                                    <View className="bg-[#141A2A] rounded-xl px-4 py-3 border border-gray-700">
                                        <TextInput
                                            value={certForm.year}
                                            onChangeText={(text) => setCertForm({ ...certForm, year: text })}
                                            placeholder="e.g., 2023"
                                            placeholderTextColor="#6B7280"
                                            keyboardType="numeric"
                                            className="text-white"
                                        />
                                    </View>
                                </View>

                                <TouchableOpacity
                                    onPress={saveCertification}
                                    className="bg-[#007BFF] rounded-xl py-4 items-center mt-4"
                                >
                                    <Text className="text-white font-bold text-lg">Save</Text>
                                </TouchableOpacity>
                            </ScrollView>
                        </View>
                    </View>
                </Modal>
            </SafeAreaView>
        </View>
    );
}
