
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image
} from 'react-native';
import { useAuth } from '../../contexts/AuthContext';

const LoginScreen = ({ navigation }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const result = await login(username, password);
      if (!result.success) {
        Alert.alert('Login Failed', result.error);
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const fillDemoCredentials = () => {
    setUsername('delivery');
    setPassword('delivery123');
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-white"
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex-1 justify-center px-6">
          {/* Logo Section */}
          <View className="items-center mb-8">
            <View className="w-20 h-20 bg-coral-500 rounded-full items-center justify-center mb-4">
              <Text className="text-white text-2xl font-bold">N</Text>
            </View>
            <Text className="text-3xl font-bold text-gray-900">Nesto Delivery</Text>
            <Text className="text-gray-600 mt-2">Partner App</Text>
          </View>

          {/* Login Form */}
          <View className="mb-6">
            <Text className="text-lg font-semibold text-gray-900 mb-6">
              Welcome back, Partner!
            </Text>

            <View className="mb-4">
              <Text className="text-gray-700 mb-2">Username</Text>
              <TextInput
                value={username}
                onChangeText={setUsername}
                placeholder="Enter your username"
                className="border border-gray-300 rounded-lg px-4 py-3 text-base"
                autoCapitalize="none"
              />
            </View>

            <View className="mb-6">
              <Text className="text-gray-700 mb-2">Password</Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                secureTextEntry
                className="border border-gray-300 rounded-lg px-4 py-3 text-base"
              />
            </View>

            <TouchableOpacity
              onPress={handleLogin}
              disabled={loading}
              className={`bg-coral-500 rounded-lg py-4 items-center ${loading ? 'opacity-50' : ''}`}
            >
              <Text className="text-white text-lg font-semibold">
                {loading ? 'Signing In...' : 'Sign In'}
              </Text>
            </TouchableOpacity>

            {/* Demo credentials button */}
            <TouchableOpacity
              onPress={fillDemoCredentials}
              className="mt-4 py-2 items-center"
            >
              <Text className="text-coral-500 text-sm">
                Use Demo Credentials (delivery / delivery123)
              </Text>
            </TouchableOpacity>
          </View>

          {/* Register Link */}
          <View className="flex-row justify-center">
            <Text className="text-gray-600">Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text className="text-coral-500 font-semibold">Register</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;
