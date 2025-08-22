
import React from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity,
  RefreshControl
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { useDelivery } from '../contexts/DeliveryContext';

const DashboardScreen = ({ navigation }) => {
  const { user } = useAuth();
  const { 
    availableDeliveries, 
    activeDelivery, 
    todayEarnings, 
    weeklyEarnings,
    refreshAvailableDeliveries 
  } = useDelivery();

  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    refreshAvailableDeliveries();
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const StatCard = ({ title, value, icon, color, onPress }) => (
    <TouchableOpacity
      onPress={onPress}
      className={`${color} rounded-xl p-4 flex-1 mx-2 shadow-sm`}
    >
      <View className="flex-row items-center justify-between">
        <View>
          <Text className="text-white text-lg font-bold">{value}</Text>
          <Text className="text-white opacity-90 text-sm mt-1">{title}</Text>
        </View>
        <Ionicons name={icon} size={32} color="white" />
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView 
      className="flex-1 bg-gray-50"
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Header */}
      <View className="bg-coral-500 px-6 py-8 rounded-b-3xl">
        <View className="flex-row items-center">
          <View className="w-12 h-12 bg-white rounded-full items-center justify-center mr-4">
            <Ionicons name="person" size={24} color="#FF6B35" />
          </View>
          <View>
            <Text className="text-white text-lg font-semibold">
              Hello, {user?.firstName}!
            </Text>
            <Text className="text-white opacity-90">
              Ready to make deliveries?
            </Text>
          </View>
        </View>

        {/* Rating and Stats */}
        <View className="flex-row items-center mt-4">
          <View className="flex-row items-center mr-6">
            <Ionicons name="star" size={18} color="#FFD700" />
            <Text className="text-white ml-1 font-semibold">
              {user?.rating || '5.0'}
            </Text>
          </View>
          <View className="flex-row items-center">
            <Ionicons name="checkmark-circle" size={18} color="white" />
            <Text className="text-white ml-1">
              {user?.totalDeliveries || 0} deliveries
            </Text>
          </View>
        </View>
      </View>

      {/* Active Delivery Alert */}
      {activeDelivery && (
        <View className="mx-6 mt-6 bg-orange-100 border-l-4 border-orange-500 p-4 rounded-lg">
          <View className="flex-row items-center">
            <Ionicons name="bicycle" size={20} color="#f97316" />
            <Text className="text-orange-800 font-semibold ml-2">
              Active Delivery in Progress
            </Text>
          </View>
          <Text className="text-orange-700 mt-1">
            Order #{activeDelivery.orderId} - {activeDelivery.customerName}
          </Text>
          <TouchableOpacity 
            onPress={() => navigation.navigate('Active')}
            className="mt-2"
          >
            <Text className="text-orange-600 font-semibold">View Details →</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Stats Cards */}
      <View className="px-4 mt-6">
        <Text className="text-xl font-bold text-gray-900 mb-4 px-2">
          Today's Overview
        </Text>
        <View className="flex-row mb-4">
          <StatCard
            title="Available Orders"
            value={availableDeliveries.length}
            icon="list"
            color="bg-blue-500"
            onPress={() => navigation.navigate('Available')}
          />
          <StatCard
            title="Today's Earnings"
            value={`$${todayEarnings.toFixed(2)}`}
            icon="wallet"
            color="bg-green-500"
          />
        </View>
        <View className="flex-row">
          <StatCard
            title="Weekly Earnings"
            value={`$${weeklyEarnings.toFixed(2)}`}
            icon="trending-up"
            color="bg-purple-500"
            onPress={() => navigation.navigate('History')}
          />
          <StatCard
            title="Active Delivery"
            value={activeDelivery ? "1" : "0"}
            icon="bicycle"
            color="bg-orange-500"
            onPress={() => navigation.navigate('Active')}
          />
        </View>
      </View>

      {/* Quick Actions */}
      <View className="px-6 mt-8 mb-6">
        <Text className="text-xl font-bold text-gray-900 mb-4">
          Quick Actions
        </Text>
        <View className="bg-white rounded-xl p-4 shadow-sm">
          <TouchableOpacity
            onPress={() => navigation.navigate('Available')}
            className="flex-row items-center justify-between py-3 border-b border-gray-100"
          >
            <View className="flex-row items-center">
              <View className="w-10 h-10 bg-blue-100 rounded-full items-center justify-center mr-3">
                <Ionicons name="list" size={20} color="#3b82f6" />
              </View>
              <View>
                <Text className="font-semibold text-gray-900">View Available Orders</Text>
                <Text className="text-gray-500 text-sm">
                  {availableDeliveries.length} orders waiting
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('History')}
            className="flex-row items-center justify-between py-3"
          >
            <View className="flex-row items-center">
              <View className="w-10 h-10 bg-purple-100 rounded-full items-center justify-center mr-3">
                <Ionicons name="time" size={20} color="#8b5cf6" />
              </View>
              <View>
                <Text className="font-semibold text-gray-900">Delivery History</Text>
                <Text className="text-gray-500 text-sm">View past deliveries</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default DashboardScreen;
