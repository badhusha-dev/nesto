
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity,
  TextInput,
  Alert,
  Switch
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';

const ProfileScreen = () => {
  const { user, logout, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    vehicleType: user?.vehicleType || 'motorcycle'
  });
  const [notifications, setNotifications] = useState(true);

  const handleSave = async () => {
    try {
      const result = await updateProfile(formData);
      if (result.success) {
        setEditing(false);
        Alert.alert('Success', 'Profile updated successfully');
      } else {
        Alert.alert('Error', result.error || 'Failed to update profile');
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred');
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout',
          style: 'destructive',
          onPress: logout
        }
      ]
    );
  };

  const ProfileField = ({ label, value, field, keyboardType = 'default' }) => (
    <View className="mb-4">
      <Text className="text-gray-700 mb-2 font-medium">{label}</Text>
      {editing ? (
        <TextInput
          value={formData[field]}
          onChangeText={(text) => setFormData(prev => ({ ...prev, [field]: text }))}
          className="border border-gray-300 rounded-lg px-4 py-3 text-base bg-white"
          keyboardType={keyboardType}
        />
      ) : (
        <Text className="text-gray-900 text-base py-3 px-4 bg-gray-50 rounded-lg">
          {value || 'Not provided'}
        </Text>
      )}
    </View>
  );

  const StatsCard = ({ title, value, icon, color }) => (
    <View className={`${color} rounded-xl p-4 flex-1 mx-2 shadow-sm`}>
      <View className="flex-row items-center justify-between">
        <View>
          <Text className="text-white text-xl font-bold">{value}</Text>
          <Text className="text-white opacity-90 text-sm mt-1">{title}</Text>
        </View>
        <Ionicons name={icon} size={28} color="white" />
      </View>
    </View>
  );

  return (
    <ScrollView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-coral-500 px-6 py-8 rounded-b-3xl">
        <View className="items-center">
          <View className="w-20 h-20 bg-white rounded-full items-center justify-center mb-4">
            <Ionicons name="person" size={40} color="#FF6B35" />
          </View>
          <Text className="text-white text-2xl font-bold">
            {user?.firstName} {user?.lastName}
          </Text>
          <Text className="text-white opacity-90 text-lg mt-1">
            Delivery Partner
          </Text>
        </View>
      </View>

      {/* Stats */}
      <View className="px-4 mt-6 mb-6">
        <View className="flex-row">
          <StatsCard
            title="Rating"
            value={user?.rating?.toFixed(1) || '5.0'}
            icon="star"
            color="bg-yellow-500"
          />
          <StatsCard
            title="Deliveries"
            value={user?.totalDeliveries || '0'}
            icon="bicycle"
            color="bg-purple-500"
          />
        </View>
      </View>

      {/* Profile Information */}
      <View className="mx-6 bg-white rounded-xl p-6 shadow-sm mb-6">
        <View className="flex-row justify-between items-center mb-6">
          <Text className="text-xl font-bold text-gray-900">
            Profile Information
          </Text>
          <TouchableOpacity
            onPress={() => editing ? handleSave() : setEditing(true)}
            className="flex-row items-center"
          >
            <Ionicons 
              name={editing ? 'checkmark' : 'create'} 
              size={20} 
              color="#FF6B35" 
            />
            <Text className="text-coral-500 font-semibold ml-2">
              {editing ? 'Save' : 'Edit'}
            </Text>
          </TouchableOpacity>
        </View>

        <ProfileField
          label="First Name"
          value={user?.firstName}
          field="firstName"
        />

        <ProfileField
          label="Last Name"
          value={user?.lastName}
          field="lastName"
        />

        <ProfileField
          label="Email"
          value={user?.email}
          field="email"
          keyboardType="email-address"
        />

        <ProfileField
          label="Phone Number"
          value={user?.phone}
          field="phone"
          keyboardType="phone-pad"
        />

        <View className="mb-4">
          <Text className="text-gray-700 mb-2 font-medium">Vehicle Type</Text>
          {editing ? (
            <View className="flex-row">
              {['motorcycle', 'bicycle', 'car'].map((type) => (
                <TouchableOpacity
                  key={type}
                  onPress={() => setFormData(prev => ({ ...prev, vehicleType: type }))}
                  className={`mr-4 px-4 py-2 rounded-lg border ${
                    formData.vehicleType === type
                      ? 'bg-coral-500 border-coral-500'
                      : 'bg-white border-gray-300'
                  }`}
                >
                  <Text className={
                    formData.vehicleType === type ? 'text-white' : 'text-gray-700'
                  }>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <Text className="text-gray-900 text-base py-3 px-4 bg-gray-50 rounded-lg">
              {user?.vehicleType?.charAt(0).toUpperCase() + user?.vehicleType?.slice(1) || 'Not specified'}
            </Text>
          )}
        </View>

        {editing && (
          <TouchableOpacity
            onPress={() => setEditing(false)}
            className="border border-gray-300 rounded-lg py-3 items-center mt-2"
          >
            <Text className="text-gray-600 font-semibold">Cancel</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Settings */}
      <View className="mx-6 bg-white rounded-xl p-6 shadow-sm mb-6">
        <Text className="text-xl font-bold text-gray-900 mb-6">
          Settings
        </Text>

        <View className="flex-row justify-between items-center mb-4">
          <View className="flex-1">
            <Text className="text-gray-900 font-medium">Push Notifications</Text>
            <Text className="text-gray-600 text-sm">
              Receive notifications for new deliveries
            </Text>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: '#d1d5db', true: '#FF6B35' }}
            thumbColor={notifications ? '#ffffff' : '#f4f3f4'}
          />
        </View>

        <TouchableOpacity className="flex-row items-center py-3 border-t border-gray-200">
          <Ionicons name="help-circle-outline" size={24} color="#6b7280" />
          <Text className="text-gray-900 ml-3 font-medium">Help & Support</Text>
        </TouchableOpacity>

        <TouchableOpacity className="flex-row items-center py-3 border-t border-gray-200">
          <Ionicons name="document-text-outline" size={24} color="#6b7280" />
          <Text className="text-gray-900 ml-3 font-medium">Terms & Privacy</Text>
        </TouchableOpacity>
      </View>

      {/* Logout Button */}
      <View className="mx-6 mb-8">
        <TouchableOpacity
          onPress={handleLogout}
          className="bg-red-500 rounded-lg py-4 items-center"
        >
          <View className="flex-row items-center">
            <Ionicons name="log-out-outline" size={20} color="white" />
            <Text className="text-white text-lg font-semibold ml-2">
              Logout
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default ProfileScreen;
