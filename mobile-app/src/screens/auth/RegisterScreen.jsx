
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';
import { useAuth } from '../../contexts/AuthContext';

const RegisterScreen = ({ navigation }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    username: '',
    password: '',
    confirmPassword: '',
    vehicleType: 'motorcycle'
  });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();

  const handleRegister = async () => {
    const { firstName, lastName, email, phone, username, password, confirmPassword } = formData;
    
    if (!firstName || !lastName || !email || !phone || !username || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      const result = await register(formData);
      if (result.success) {
        Alert.alert('Success', 'Account created successfully!');
      } else {
        Alert.alert('Registration Failed', result.error);
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-white"
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex-1 justify-center px-6 py-8">
          {/* Header */}
          <View className="items-center mb-8">
            <View className="w-20 h-20 bg-coral-500 rounded-full items-center justify-center mb-4">
              <Text className="text-white text-2xl font-bold">N</Text>
            </View>
            <Text className="text-3xl font-bold text-gray-900">Join Nesto</Text>
            <Text className="text-gray-600 mt-2">Become a delivery partner</Text>
          </View>

          {/* Registration Form */}
          <View className="mb-6">
            <View className="flex-row mb-4">
              <View className="flex-1 mr-2">
                <Text className="text-gray-700 mb-2">First Name</Text>
                <TextInput
                  value={formData.firstName}
                  onChangeText={(value) => updateFormData('firstName', value)}
                  placeholder="First name"
                  className="border border-gray-300 rounded-lg px-4 py-3 text-base"
                />
              </View>
              <View className="flex-1 ml-2">
                <Text className="text-gray-700 mb-2">Last Name</Text>
                <TextInput
                  value={formData.lastName}
                  onChangeText={(value) => updateFormData('lastName', value)}
                  placeholder="Last name"
                  className="border border-gray-300 rounded-lg px-4 py-3 text-base"
                />
              </View>
            </View>

            <View className="mb-4">
              <Text className="text-gray-700 mb-2">Email</Text>
              <TextInput
                value={formData.email}
                onChangeText={(value) => updateFormData('email', value)}
                placeholder="Enter your email"
                keyboardType="email-address"
                autoCapitalize="none"
                className="border border-gray-300 rounded-lg px-4 py-3 text-base"
              />
            </View>

            <View className="mb-4">
              <Text className="text-gray-700 mb-2">Phone Number</Text>
              <TextInput
                value={formData.phone}
                onChangeText={(value) => updateFormData('phone', value)}
                placeholder="Enter your phone number"
                keyboardType="phone-pad"
                className="border border-gray-300 rounded-lg px-4 py-3 text-base"
              />
            </View>

            <View className="mb-4">
              <Text className="text-gray-700 mb-2">Username</Text>
              <TextInput
                value={formData.username}
                onChangeText={(value) => updateFormData('username', value)}
                placeholder="Choose a username"
                autoCapitalize="none"
                className="border border-gray-300 rounded-lg px-4 py-3 text-base"
              />
            </View>

            <View className="mb-4">
              <Text className="text-gray-700 mb-2">Password</Text>
              <TextInput
                value={formData.password}
                onChangeText={(value) => updateFormData('password', value)}
                placeholder="Create a password"
                secureTextEntry
                className="border border-gray-300 rounded-lg px-4 py-3 text-base"
              />
            </View>

            <View className="mb-6">
              <Text className="text-gray-700 mb-2">Confirm Password</Text>
              <TextInput
                value={formData.confirmPassword}
                onChangeText={(value) => updateFormData('confirmPassword', value)}
                placeholder="Confirm your password"
                secureTextEntry
                className="border border-gray-300 rounded-lg px-4 py-3 text-base"
              />
            </View>

            <TouchableOpacity
              onPress={handleRegister}
              disabled={loading}
              className={`bg-coral-500 rounded-lg py-4 items-center ${loading ? 'opacity-50' : ''}`}
            >
              <Text className="text-white text-lg font-semibold">
                {loading ? 'Creating Account...' : 'Create Account'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Login Link */}
          <View className="flex-row justify-center">
            <Text className="text-gray-600">Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text className="text-coral-500 font-semibold">Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default RegisterScreen;
